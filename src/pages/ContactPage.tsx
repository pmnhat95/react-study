import { useTheme } from "../context/ThemeContext";

export default function ContactPage() {
  const { theme } = useTheme();

  const cardStyle: React.CSSProperties = {
    padding: 20,
    borderRadius: 12,
    border: theme === 'dark' ? '1px solid #334155' : '1px solid #e2e8f0',
    backgroundColor: theme === 'dark' ? '#1e293b' : '#f8fafc',
    marginBottom: 16,
  };

  const labelStyle: React.CSSProperties = {
    fontWeight: 'bold',
    marginRight: 8,
    minWidth: 100,
    display: 'inline-block',
  };

  return (
    <div style={{ maxWidth: 600 }}>
      <h2>📬 Liên hệ</h2>
      <p style={{ marginBottom: 20, color: theme === 'dark' ? '#94a3b8' : '#64748b' }}>
        Nếu bạn có câu hỏi hoặc góp ý, hãy liên hệ với chúng tôi qua các thông tin bên dưới.
      </p>

      <div style={cardStyle}>
        <p><span style={labelStyle}>👤 Họ tên:</span>Nguyễn Văn A</p>
        <p><span style={labelStyle}>📧 Email:</span>contact@noteapp.vn</p>
        <p><span style={labelStyle}>📞 Điện thoại:</span>0123 456 789</p>
        <p><span style={labelStyle}>📍 Địa chỉ:</span>123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
      </div>

      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>🕐 Giờ làm việc</h3>
        <p>Thứ Hai – Thứ Sáu: 8:00 – 17:00</p>
        <p>Thứ Bảy: 8:00 – 12:00</p>
        <p>Chủ Nhật: Nghỉ</p>
      </div>
    </div>
  );
}
