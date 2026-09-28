package ortalia.backend.repository;

import ortalia.backend.model.UserPlant;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserPlantRepository extends JpaRepository<UserPlant, Long> {

    Optional<UserPlant> findByUserId(Long userId);

}
