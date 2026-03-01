import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Conexion {
    // Configuración de la base de datos
    private static final String URL = "jdbc:mysql://localhost:3306/nombre_tu_db";
    private static final String USER = "root";
    private static final String PASS = "tu_password"; // Pon aquí tu contraseña de MySQL

    public static Connection conectar() {
        Connection con = null;
        try {
            // Establece la conexión JDBC
            con = DriverManager.getConnection(URL, USER, PASS);
            System.out.println("✅ Conexión JDBC exitosa");
        } catch (SQLException e) {
            System.out.println("❌ Error en la conexión: " + e.getMessage());
        }
        return con;
    }
}