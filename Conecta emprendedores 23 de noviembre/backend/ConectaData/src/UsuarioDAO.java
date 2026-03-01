import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class UsuarioDAO {
    // Método para Insertar (la 'C' del CRUD)
    public boolean registrar(Usuario usr) {
        String sql = "INSERT INTO usuarios (nombre, correo) VALUES (?, ?)";
        
        try (Connection con = Conexion.conectar();
             PreparedStatement ps = con.prepareStatement(sql)) {
            
            ps.setString(1, usr.getNombre());
            ps.setString(2, usr.getCorreo());
            ps.executeUpdate();
            return true;
            
        } catch (SQLException e) {
            System.out.println("Error al registrar: " + e.getMessage());
            return false;
        }
    }
}