const BookingModel = require('../models/booking.model');
const StudioModel  = require('../models/studio.model');
const UserModel    = require('../models/user.model');
const db           = require('../config/database');
const jwt          = require('jsonwebtoken');

/**
 * Buat booking studio baru
 * @async
 * @route POST /api/bookings
 * @param {Object} req - Express request object
 * @param {Object} req.body - Request body
 * @param {number} req.body.id_studio - ID studio yang akan dipesan
 * @param {string} req.body.tanggal - Tanggal booking (YYYY-MM-DD atau ISO format)
 * @param {string} req.body.jam_mulai - Jam mulai (HH:mm format)
 * @param {string} req.body.jam_selesai - Jam selesai (HH:mm format)
 * @param {string} [req.body.catatan] - Catatan tambahan (opsional)
 * @param {Object} req.user - User object dari JWT token
 * @param {number} req.user.id_user - ID user yang booking
 * @param {Object} res - Express response object
 * @returns {201} Booking berhasil dibuat
 * @returns {Object} { success: true, data: Booking }
 * @throws {400} Jika field wajib kosong atau data invalid
 * @throws {404} Studio tidak ditemukan
 * @throws {409} Jadwal sudah dipesan
 * @throws {500} Server error
 * @requires customer
 */
const createBooking = async (req, res) => {
  try {
    const { id_studio, tanggal, jam_mulai, jam_selesai, catatan } = req.body;
    const id_user = req.user.id_user;

    // Validasi input
    if (!id_studio || !tanggal || !jam_mulai || !jam_selesai) {
      return res.status(400).json({ success: false, message: 'Semua field wajib diisi.' });
    }

    // Normalize tanggal ke format YYYY-MM-DD (ambil bagian tanggal aja, tanpa konversi timezone)
    // Jika input sudah format YYYY-MM-DD, gunakan as-is
    // Jika ada 'T' (ISO format), ambil bagian sebelum T
    const normalizedDate = (tanggal && tanggal.includes ? tanggal.split('T')[0] : tanggal);
    
    // DEBUG: Log tanggal yang diterima
    console.log(`[DEBUG] createBooking - Input tanggal: "${tanggal}", Normalized: "${normalizedDate}"`);
    
    // Validasi jam
    if (jam_mulai >= jam_selesai) {
      return res.status(400).json({ success: false, message: 'Jam mulai harus lebih awal dari jam selesai.' });
    }

    // Validasi tanggal tidak di masa lalu (gunakan string comparison)
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    console.log(`[DEBUG] createBooking - Today: "${today}", Checking: "${normalizedDate}" < "${today}" ? ${normalizedDate < today}`);
    if (normalizedDate < today) {
      return res.status(400).json({ success: false, message: 'Tanggal booking tidak boleh di masa lalu.' });
    }

    // Cek studio tersedia
    const studio = await StudioModel.findById(id_studio);
    if (!studio) {
      return res.status(404).json({ success: false, message: 'Studio tidak ditemukan.' });
    }
    if (studio.status !== 'aktif') {
      return res.status(400).json({ success: false, message: 'Studio tidak tersedia saat ini.' });
    }

    // ⚡ Cek bentrok jadwal (gunakan tanggal ternormalisasi)
    const isAvailable = await BookingModel.isScheduleAvailable(id_studio, normalizedDate, jam_mulai, jam_selesai);
    if (!isAvailable) {
      return res.status(409).json({
        success: false,
        message: 'Jadwal yang dipilih sudah dipesan. Silakan pilih jam yang lain.',
      });
    }

    // Hitung total harga
    const jamMulaiNum   = parseFloat(jam_mulai.split(':')[0])   + parseFloat(jam_mulai.split(':')[1])   / 60;
    const jamSelesaiNum = parseFloat(jam_selesai.split(':')[0]) + parseFloat(jam_selesai.split(':')[1]) / 60;
    const durasiJam     = jamSelesaiNum - jamMulaiNum;
    const total_harga   = durasiJam * parseFloat(studio.harga_per_jam);

    console.log(`[DEBUG] createBooking - Final insert: tanggal="${normalizedDate}", jam_mulai="${jam_mulai}", jam_selesai="${jam_selesai}"`);
    
    const id_booking = await BookingModel.create({
      id_user, id_studio, tanggal: normalizedDate, jam_mulai, jam_selesai, total_harga, catatan,
    });

    const booking = await BookingModel.findById(id_booking);
    console.log(`[DEBUG] createBooking - Created booking ID ${id_booking}, stored tanggal: "${booking.tanggal}"`);

    res.status(201).json({
      success: true,
      message: 'Booking berhasil dibuat. Silakan upload bukti pembayaran.',
      data: booking,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil semua bookings (admin view)
 * @async
 * @route GET /api/bookings
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {200} List semua bookings
 * @returns {Array} Array of Booking objects dengan detail lengkap
 * @throws {500} Server error
 * @requires admin
 */
const getAllBookings = async (req, res) => {
  try {
    const bookings = await BookingModel.findAll();
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil bookings milik user yang sedang login
 * @async
 * @route GET /api/bookings/my
 * @param {Object} req - Express request object
 * @param {Object} req.user - User object dari JWT token
 * @param {number} req.user.id_user - ID user yang login
 * @param {Object} res - Express response object
 * @returns {200} List bookings milik user
 * @returns {Array} Array of Booking objects
 * @throws {500} Server error
 * @requires customer
 */
const getMyBookings = async (req, res) => {
  try {
    const bookings = await BookingModel.findByUserId(req.user.id_user);
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil semua bookings user tertentu (admin view)
 * @async
 * @route GET /api/bookings/user/:id
 * @param {Object} req - Express request object
 * @param {string} req.params.id - User ID
 * @param {Object} res - Express response object
 * @returns {200} List bookings user
 * @returns {Array} Array of Booking objects
 * @throws {500} Server error
 * @requires admin
 */
const getBookingsByUser = async (req, res) => {
  try {
    const bookings = await BookingModel.findByUserId(req.params.id);
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil detail booking tertentu
 * @async
 * @route GET /api/bookings/:id
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Booking ID
 * @param {Object} req.user - User object dari JWT token
 * @param {Object} res - Express response object
 * @returns {200} Detail booking berhasil diambil
 * @returns {Object} Booking object
 * @throws {404} Booking tidak ditemukan
 * @throws {403} Customer tidak bisa lihat booking orang lain
 * @throws {500} Server error
 * @note Customer hanya bisa melihat booking miliknya sendiri
 */
const getBookingById = async (req, res) => {
  try {
    const booking = await BookingModel.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });

    // Customer hanya boleh lihat booking sendiri
    if (req.user.role === 'customer' && booking.id_user !== req.user.id_user) {
      return res.status(403).json({ success: false, message: 'Akses ditolak.' });
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Update status booking (admin)
 * @async
 * @route PUT /api/bookings/:id
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Booking ID
 * @param {Object} req.body - Request body
 * @param {string} req.body.status_booking - Status baru (pending/confirmed/rejected/cancelled)
 * @param {string} [req.body.catatan_admin] - Catatan admin (wajib jika reject)
 * @param {Object} res - Express response object
 * @returns {200} Status booking berhasil diupdate
 * @returns {Object} { success: true, data: Booking }
 * @throws {400} Jika status tidak valid atau catatan kosong (untuk reject)
 * @throws {404} Booking tidak ditemukan
 * @throws {500} Server error
 * @requires admin
 */
const updateBookingStatus = async (req, res) => {
  try {
    const { status_booking, catatan_admin } = req.body;
    const validStatus = ['pending', 'confirmed', 'rejected', 'cancelled'];
    if (!validStatus.includes(status_booking)) {
      return res.status(400).json({ success: false, message: 'Status tidak valid.' });
    }

    // Validasi: jika reject, catatan_admin wajib
    if (status_booking === 'rejected' && !catatan_admin) {
      return res.status(400).json({ success: false, message: 'Catatan penolakan wajib diisi.' });
    }

    const affected = await BookingModel.updateStatus(req.params.id, status_booking, catatan_admin || null);
    if (!affected) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });

    const booking = await BookingModel.findById(req.params.id);
    res.json({ success: true, message: `Status booking diubah menjadi "${status_booking}".`, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil jadwal booking pada hari tertentu (untuk calendar view)
 * @async
 * @route GET /api/bookings/schedule
 * @param {Object} req - Express request object
 * @param {Object} req.query - Query parameters
 * @param {number} req.query.id_studio - Studio ID
 * @param {string} req.query.tanggal - Tanggal (YYYY-MM-DD format)
 * @param {Object} res - Express response object
 * @returns {200} Jadwal pada tanggal tersebut
 * @returns {Array} Array of bookings pada tanggal tersebut
 * @throws {400} Jika id_studio atau tanggal kosong
 * @throws {500} Server error
 * @public
 */
const getSchedule = async (req, res) => {
  try {
    const { id_studio, tanggal } = req.query;
    if (!tanggal) {
      return res.status(400).json({ success: false, message: 'tanggal wajib diisi.' });
    }
    // Normalize tanggal ke format YYYY-MM-DD
    const normalizedDate = tanggal.split('T')[0]
    const schedule = await BookingModel.getScheduleByStudioAndDate(id_studio || null, normalizedDate);
    res.json({ success: true, data: schedule });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil jadwal booking seluruh bulan (untuk calendar view bulanan)
 */
const getScheduleByMonth = async (req, res) => {
  try {
    const { id_studio, year, month } = req.query;
    if (!year || !month) {
      return res.status(400).json({ success: false, message: 'year dan month wajib diisi.' });
    }
    const schedule = await BookingModel.getScheduleByStudioAndMonth(id_studio || null, year, month);
    res.json({ success: true, data: schedule });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Customer membatalkan booking studio
 * @async
 * @route PUT /api/bookings/:id/cancel
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Booking ID
 * @param {Object} req.body - Request body
 * @param {string} req.body.catatan_cancel - Alasan pembatalan
 * @param {Object} req.user - User object dari JWT token
 * @param {number} req.user.id_user - ID user yang login
 * @param {Object} res - Express response object
 * @returns {200} Booking berhasil dibatalkan
 * @returns {Object} { success: true, message: string }
 * @throws {400} Jika catatan kosong atau status booking tidak bisa dibatalkan
 * @throws {403} Jika customer mencoba membatalkan booking milik orang lain
 * @throws {404} Booking tidak ditemukan
 * @throws {500} Server error
 * @requires customer
 */
const cancelBooking = async (req, res) => {
  try {
    const { catatan_cancel } = req.body;
    const id_booking = req.params.id;
    const id_user = req.user.id_user;

    if (!catatan_cancel || !catatan_cancel.trim()) {
      return res.status(400).json({ success: false, message: 'Catatan pembatalan wajib diisi.' });
    }

    // Cek booking milik user ini
    const booking = await BookingModel.findById(id_booking);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });
    if (booking.id_user !== id_user) return res.status(403).json({ success: false, message: 'Akses ditolak.' });

    // Cek status booking - hanya pending/confirmed yang bisa di-cancel
    if (!['pending', 'confirmed'].includes(booking.status_booking)) {
      return res.status(400).json({ success: false, message: `Booking dengan status ${booking.status_booking} tidak bisa dibatalkan.` });
    }

    const affected = await BookingModel.cancelBooking(id_booking, catatan_cancel);
    if (!affected) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });

    res.json({ success: true, message: 'Booking berhasil dibatalkan.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Admin menandai booking sebagai lunas dengan metode pembayaran
 * @async
 * @route PUT /api/bookings/:id/payment
 * @param {Object} req - Express request object
 * @param {string} req.params.id - Booking ID
 * @param {Object} req.body - Request body
 * @param {string} req.body.status_payment - Status pembayaran (pending/verified/rejected)
 * @param {string} req.body.metode - Metode pembayaran (qris/cash)
 * @param {Object} res - Express response object
 * @returns {200} Pembayaran booking berhasil diperbarui
 * @returns {Object} { success: true, message: string, data: Booking }
 * @throws {400} Jika parameter tidak valid atau kosong
 * @throws {404} Booking tidak ditemukan
 * @throws {500} Server error
 * @requires admin
 */
const updatePaymentStatus = async (req, res) => {
  try {
    const PaymentModel = require('../models/payment.model');
    const { status_payment, metode } = req.body;
    const id_booking = req.params.id;

    console.log('[DEBUG] updatePaymentStatus called', { id_booking, status_payment, metode });

    // Validasi input
    if (!status_payment || !metode) {
      console.log('[DEBUG] Validation failed - missing status_payment or metode');
      return res.status(400).json({ success: false, message: 'Status pembayaran dan metode wajib diisi.' });
    }

    const validStatus = ['pending', 'verified', 'rejected'];
    if (!validStatus.includes(status_payment)) {
      return res.status(400).json({ success: false, message: 'Status pembayaran tidak valid.' });
    }

    const validMetode = ['qris', 'cash'];
    if (!validMetode.includes(metode)) {
      return res.status(400).json({ success: false, message: 'Metode pembayaran tidak valid.' });
    }

    // Cek booking exists
    const booking = await BookingModel.findById(id_booking);
    if (!booking) {
      console.log('[DEBUG] Booking not found:', id_booking);
      return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });
    }

    console.log('[DEBUG] Booking found:', { id_booking, status: booking.status_booking });

    // Update atau create payment
    const db = require('../config/database');
    
    // Cek apakah payment sudah ada
    const [existingPayment] = await db.query(
      'SELECT id_payment FROM payments WHERE id_booking = ?',
      [id_booking]
    );

    console.log('[DEBUG] Existing payment check:', { exists: existingPayment.length > 0 });

    if (existingPayment.length > 0) {
      // Update existing payment
      console.log('[DEBUG] Updating existing payment');
      await db.query(
        'UPDATE payments SET status_payment = ?, metode = ? WHERE id_booking = ?',
        [status_payment, metode, id_booking]
      );
    } else {
      // Create new payment
      console.log('[DEBUG] Creating new payment');
      await db.query(
        'INSERT INTO payments (id_booking, metode, status_payment) VALUES (?, ?, ?)',
        [id_booking, metode, status_payment]
      );
    }

    const updatedBooking = await BookingModel.findById(id_booking);
    console.log('[DEBUG] Payment updated successfully', { id_booking, metode });
    
    res.json({ 
      success: true, 
      message: `Booking ditandai sebagai lunas dengan metode ${metode.toUpperCase()}.`, 
      data: updatedBooking 
    });
  } catch (err) {
    console.error('[ERROR] updatePaymentStatus error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Buat booking studio sebagai Guest (tanpa harus daftar/login terlebih dahulu)
 * @route POST /api/bookings/guest
 * @access Public
 */
const createGuestBooking = async (req, res) => {
  try {
    const { id_studio, tanggal, jam_mulai, jam_selesai, catatan, nama, no_hp, email } = req.body;

    if (!nama || !no_hp || !id_studio || !tanggal || !jam_mulai || !jam_selesai) {
      return res.status(400).json({
        success: false,
        message: 'Nama, No. WhatsApp, studio, tanggal, dan jam wajib diisi.',
      });
    }

    const cleanPhone = String(no_hp).replace(/[^0-9+]/g, '');
    if (cleanPhone.length < 9) {
      return res.status(400).json({ success: false, message: 'Nomor WhatsApp/HP tidak valid.' });
    }

    const normalizedDate = tanggal && tanggal.includes ? tanggal.split('T')[0] : tanggal;
    if (jam_mulai >= jam_selesai) {
      return res.status(400).json({ success: false, message: 'Jam mulai harus lebih awal dari jam selesai.' });
    }

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (normalizedDate < today) {
      return res.status(400).json({ success: false, message: 'Tanggal booking tidak boleh di masa lalu.' });
    }

    const studio = await StudioModel.findById(id_studio);
    if (!studio) {
      return res.status(404).json({ success: false, message: 'Studio tidak ditemukan.' });
    }
    if (studio.status !== 'aktif') {
      return res.status(400).json({ success: false, message: 'Studio tidak tersedia saat ini.' });
    }

    const isAvailable = await BookingModel.isScheduleAvailable(id_studio, normalizedDate, jam_mulai, jam_selesai);
    if (!isAvailable) {
      return res.status(409).json({
        success: false,
        message: 'Jadwal yang dipilih sudah dipesan. Silakan pilih jam yang lain.',
      });
    }

    // Cari atau buat akun guest customer secara otomatis
    let guestUser = null;
    if (email) {
      guestUser = await UserModel.findByEmail(email.trim().toLowerCase());
    }
    if (!guestUser) {
      const [byPhone] = await db.query('SELECT * FROM users WHERE no_hp = ? LIMIT 1', [cleanPhone]);
      if (byPhone && byPhone.length > 0) {
        guestUser = byPhone[0];
      }
    }

    let id_user;
    if (guestUser) {
      id_user = guestUser.id_user;
    } else {
      const guestEmail = email
        ? email.trim().toLowerCase()
        : `guest_${cleanPhone.replace(/\D/g, '')}_${Date.now()}@guest.soundville.local`;
      const randomPass = Math.random().toString(36).slice(-10) + 'Sv!';
      id_user = await UserModel.create({
        nama: nama.trim(),
        email: guestEmail,
        password: randomPass,
        no_hp: cleanPhone,
        role: 'customer',
      });
      guestUser = await UserModel.findById(id_user);
    }

    const jamMulaiNum   = parseFloat(jam_mulai.split(':')[0])   + parseFloat(jam_mulai.split(':')[1])   / 60;
    const jamSelesaiNum = parseFloat(jam_selesai.split(':')[0]) + parseFloat(jam_selesai.split(':')[1]) / 60;
    const durasiJam     = jamSelesaiNum - jamMulaiNum;
    const total_harga   = durasiJam * parseFloat(studio.harga_per_jam);

    const id_booking = await BookingModel.create({
      id_user, id_studio, tanggal: normalizedDate, jam_mulai, jam_selesai, total_harga, catatan,
    });
    const booking = await BookingModel.findById(id_booking);

    // Terbitkan token sesi sementara agar guest bisa langsung upload bukti transfer tanpa login
    const token = jwt.sign(
      { id_user, role: guestUser?.role || 'customer', nama: guestUser?.nama || nama.trim() },
      process.env.JWT_SECRET || 'soundville_jwt_secret_key_2024',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      message: 'Booking berhasil dibuat! Silakan lanjutkan pembayaran.',
      data: booking,
      token,
      user: {
        id_user,
        nama: guestUser?.nama || nama.trim(),
        email: guestUser?.email,
        no_hp: cleanPhone,
        role: 'customer',
      },
    });
  } catch (err) {
    console.error('[ERROR] createGuestBooking:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Ambil notifikasi booking masuk & daftar operator untuk reminder WhatsApp
 * @route GET /api/bookings/notifications
 * @access Admin & Operator
 */
const getBookingNotifications = async (req, res) => {
  try {
    const [pendingRows] = await db.query(`
      SELECT b.id_booking, b.tanggal, b.jam_mulai, b.jam_selesai, b.total_harga, b.status_booking, b.catatan, b.created_at,
             s.nama_studio, u.nama AS nama_customer, u.no_hp AS no_hp_customer,
             p.tipe_pembayaran, p.status_payment
      FROM bookings b
      JOIN studios s ON b.id_studio = s.id_studio
      JOIN users u   ON b.id_user   = u.id_user
      INNER JOIN payments p ON p.id_booking = b.id_booking
      WHERE b.status_booking = 'pending'
        AND p.bukti_transfer IS NOT NULL AND p.bukti_transfer <> ''
      ORDER BY b.created_at DESC
      LIMIT 10
    `);

    const [countRows] = await db.query(`
      SELECT COUNT(*) AS total
      FROM bookings b
      INNER JOIN payments p ON p.id_booking = b.id_booking
      WHERE b.status_booking = 'pending'
        AND p.bukti_transfer IS NOT NULL AND p.bukti_transfer <> ''
    `);

    const [historyRows] = await db.query(`
      SELECT b.id_booking, b.tanggal, b.jam_mulai, b.jam_selesai, b.total_harga, b.status_booking, b.catatan, b.created_at,
             s.nama_studio, u.nama AS nama_customer, u.no_hp AS no_hp_customer,
             p.tipe_pembayaran, p.status_payment
      FROM bookings b
      JOIN studios s ON b.id_studio = s.id_studio
      JOIN users u   ON b.id_user   = u.id_user
      INNER JOIN payments p ON p.id_booking = b.id_booking
      WHERE p.bukti_transfer IS NOT NULL AND p.bukti_transfer <> ''
      ORDER BY b.created_at DESC
      LIMIT 25
    `);

    const [operators] = await db.query(`
      SELECT id_user, nama, no_hp, email
      FROM users
      WHERE role IN ('operator', 'admin')
      ORDER BY CASE WHEN role = 'operator' THEN 0 ELSE 1 END, id_user ASC
    `);

    const [upcomingShifts] = await db.query(`
      SELECT s.id_shift, TO_CHAR(s.tanggal, 'YYYY-MM-DD') AS tanggal, s.jam_mulai, s.jam_selesai,
             s.status_shift, s.catatan, u.id_user, u.nama AS nama_operator, u.no_hp
      FROM operator_shifts s
      JOIN users u ON s.id_user = u.id_user
      WHERE s.tanggal >= CURRENT_DATE
        AND s.status_shift NOT IN ('absent', 'cancelled')
      ORDER BY s.tanggal ASC, s.jam_mulai ASC
      LIMIT 15
    `);

    res.json({
      success: true,
      data: {
        pendingCount: parseInt(countRows[0]?.total || 0, 10),
        recentPending: pendingRows,
        history: historyRows,
        operators,
        upcomingShifts,
      },
    });
  } catch (err) {
    console.error('[ERROR] getBookingNotifications:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Reschedule jadwal booking (Customer pemilik atau Admin)
 * @route PUT /api/bookings/:id/reschedule
 */
const rescheduleBooking = async (req, res) => {
  try {
    const id_booking = req.params.id;
    const { tanggal, jam_mulai, jam_selesai, catatan } = req.body;

    if (!tanggal || !jam_mulai || !jam_selesai) {
      return res.status(400).json({ success: false, message: 'Tanggal, jam mulai, dan jam selesai wajib diisi.' });
    }
    if (jam_mulai >= jam_selesai) {
      return res.status(400).json({ success: false, message: 'Jam mulai harus lebih awal dari jam selesai.' });
    }

    const normalizedDate = tanggal && tanggal.includes ? tanggal.split('T')[0] : tanggal;
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (normalizedDate < today) {
      return res.status(400).json({ success: false, message: 'Tanggal reschedule tidak boleh di masa lalu.' });
    }

    const booking = await BookingModel.findById(id_booking);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });
    }

    const isStaff = ['admin', 'operator'].includes(req.user.role);
    if (!isStaff && booking.id_user !== req.user.id_user) {
      return res.status(403).json({ success: false, message: 'Akses ditolak.' });
    }
    if (['rejected', 'cancelled'].includes(booking.status_booking)) {
      return res.status(400).json({ success: false, message: 'Booking yang sudah dibatalkan/ditolak tidak bisa di-reschedule.' });
    }

    const isAvailable = await BookingModel.isScheduleAvailable(
      booking.id_studio, normalizedDate, jam_mulai, jam_selesai, id_booking
    );
    if (!isAvailable) {
      return res.status(409).json({
        success: false,
        message: 'Jadwal baru yang dipilih sudah terpesan. Silakan pilih jam lain.',
      });
    }

    const studio = await StudioModel.findById(booking.id_studio);
    const jamMulaiNum   = parseFloat(jam_mulai.split(':')[0])   + parseFloat(jam_mulai.split(':')[1])   / 60;
    const jamSelesaiNum = parseFloat(jam_selesai.split(':')[0]) + parseFloat(jam_selesai.split(':')[1]) / 60;
    const durasiJam     = jamSelesaiNum - jamMulaiNum;
    const total_harga   = durasiJam * parseFloat(studio?.harga_per_jam || 0);

    if (isStaff) {
      // Admin/Operator langsung ubah jadwal
      const updatedNote = (catatan || booking.catatan || null);
      await db.query(
        `UPDATE bookings
         SET tanggal = ?, jam_mulai = ?, jam_selesai = ?, total_harga = ?, catatan = ?
         WHERE id_booking = ?`,
        [normalizedDate, jam_mulai, jam_selesai, total_harga, updatedNote, id_booking]
      );
    } else {
      // Customer mengajukan reschedule: simpan jadwal baru di catatan dulu, jadwal asli tetap sampai disetujui
      const reqPayload = JSON.stringify({
        tanggal: normalizedDate,
        jam_mulai,
        jam_selesai,
        total_harga,
      });
      const baseNote = String(catatan || booking.catatan || '')
        .replace(/\[RESCHEDULE_REQ:\{[^\}]*\}\]\s*/g, '')
        .replace(/\[RESCHEDULED\]\s*/g, '')
        .trim();
      const updatedNote = `[RESCHEDULED] [RESCHEDULE_REQ:${reqPayload}] ${baseNote}`.trim();

      await db.query(
        `UPDATE bookings
         SET catatan = ?, created_at = CURRENT_TIMESTAMP
         WHERE id_booking = ?`,
        [updatedNote, id_booking]
      );
    }

    const updated = await BookingModel.findById(id_booking);
    res.json({
      success: true,
      message: isStaff
        ? 'Jadwal booking berhasil di-reschedule!'
        : 'Pengajuan reschedule terkirim! Menunggu persetujuan admin.',
      data: updated,
    });
  } catch (err) {
    console.error('[ERROR] rescheduleBooking:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Setujui atau tolak pengajuan reschedule (Admin atau Customer)
 * @route PUT /api/bookings/:id/reschedule-decision
 */
const decideReschedule = async (req, res) => {
  try {
    const id_booking = req.params.id;
    const { decision, note } = req.body;

    if (!['approve', 'reject'].includes(decision)) {
      return res.status(400).json({ success: false, message: 'Decision harus approve atau reject.' });
    }
    if (decision === 'reject' && (!note || !note.trim())) {
      return res.status(400).json({ success: false, message: 'Note alasan penolakan reschedule wajib diisi.' });
    }

    const booking = await BookingModel.findById(id_booking);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking tidak ditemukan.' });
    }

    const isStaff = ['admin', 'operator'].includes(req.user.role);
    if (!isStaff && booking.id_user !== req.user.id_user) {
      return res.status(403).json({ success: false, message: 'Akses ditolak.' });
    }

    const rawCatatan = String(booking.catatan || '');
    const reqMatch = rawCatatan.match(/\[RESCHEDULE_REQ:(\{[^\}]*\})\]/);
    let pendingReq = null;
    if (reqMatch) {
      try { pendingReq = JSON.parse(reqMatch[1]); } catch {}
    }

    const cleanNote = rawCatatan
      .replace(/\[RESCHEDULE_REQ:\{[^\}]*\}\]\s*/g, '')
      .replace(/\[RESCHEDULED\]\s*/g, '')
      .replace(/\[RESCHEDULE DITOLAK:[^\]]*\]\s*/g, '')
      .replace(/\[RESCHEDULE DISETUJUI\]\s*/g, '')
      .trim();

    if (decision === 'approve') {
      const nextCatatan = cleanNote ? `[RESCHEDULE DISETUJUI] ${cleanNote}` : '[RESCHEDULE DISETUJUI]';
      if (pendingReq && pendingReq.tanggal && pendingReq.jam_mulai && pendingReq.jam_selesai) {
        await db.query(
          `UPDATE bookings
           SET tanggal = ?, jam_mulai = ?, jam_selesai = ?, total_harga = ?, status_booking = 'confirmed', catatan = ?, catatan_admin = NULL
           WHERE id_booking = ?`,
          [pendingReq.tanggal, pendingReq.jam_mulai, pendingReq.jam_selesai, pendingReq.total_harga ?? booking.total_harga, nextCatatan, id_booking]
        );
      } else {
        await db.query(
          `UPDATE bookings SET status_booking = 'confirmed', catatan = ?, catatan_admin = NULL WHERE id_booking = ?`,
          [nextCatatan, id_booking]
        );
      }
    } else {
      const rejectNote = note.trim();
      const nextCatatan = `[RESCHEDULE DITOLAK: ${rejectNote}] ${cleanNote}`.trim();
      // Cukup tolak reschedule saja — jadwal asli & status booking tidak berubah
      await db.query(
        `UPDATE bookings SET catatan_admin = ?, catatan = ? WHERE id_booking = ?`,
        [rejectNote, nextCatatan, id_booking]
      );
    }

    const updated = await BookingModel.findById(id_booking);
    res.json({
      success: true,
      message: decision === 'approve' ? 'Reschedule disetujui!' : 'Reschedule ditolak.',
      data: updated,
    });
  } catch (err) {
    console.error('[ERROR] decideReschedule:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createBooking,
  createGuestBooking,
  getBookingNotifications,
  rescheduleBooking,
  decideReschedule,
  getAllBookings,
  getMyBookings,
  getBookingsByUser,
  getBookingById,
  updateBookingStatus,
  updatePaymentStatus,
  cancelBooking,
  getSchedule,
  getScheduleByMonth,
};
