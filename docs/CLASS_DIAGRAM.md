# Diagramme de Classes UML - Task Manager

## Diagramme Complet

```mermaid
classDiagram
    %% Entités
    class User {
        -Long id
        -String username
        -String email
        -String password
        -LocalDateTime createdAt
        -List~Task~ tasks
        +User()
        +User(String, String, String)
    }

    class Task {
        -Long id
        -String title
        -String description
        -TaskStatus status
        -TaskPriority priority
        -LocalDateTime createdAt
        -LocalDateTime updatedAt
        -User user
        +Task()
        +Task(String, String, TaskStatus, TaskPriority, User)
    }

    class TaskStatus {
        <<enumeration>>
        TODO
        IN_PROGRESS
        DONE
    }

    class TaskPriority {
        <<enumeration>>
        LOW
        MEDIUM
        HIGH
    }

    %% Controllers
    class AuthController {
        -AuthService authService
        +signup(SignupRequest) ResponseEntity
        +login(LoginRequest) ResponseEntity
    }

    class TaskController {
        -TaskService taskService
        +getAllTasks(TaskStatus, TaskPriority) ResponseEntity
        +getTaskById(Long) ResponseEntity
        +createTask(TaskDTO) ResponseEntity
        +updateTask(Long, TaskDTO) ResponseEntity
        +deleteTask(Long) ResponseEntity
        +getStatistics() ResponseEntity
    }

    %% Services
    class AuthService {
        -UserRepository userRepository
        -PasswordEncoder passwordEncoder
        -AuthenticationManager authenticationManager
        -JwtUtil jwtUtil
        +signup(SignupRequest) AuthResponse
        +login(LoginRequest) AuthResponse
    }

    class TaskService {
        -TaskRepository taskRepository
        -UserRepository userRepository
        +getAllTasks(TaskStatus, TaskPriority) List~TaskDTO~
        +getTaskById(Long) TaskDTO
        +createTask(TaskDTO) TaskDTO
        +updateTask(Long, TaskDTO) TaskDTO
        +deleteTask(Long) void
        +getStatistics() TaskStatistics
        -getCurrentUser() User
        -convertToDTO(Task) TaskDTO
    }

    %% Repositories
    class UserRepository {
        <<interface>>
        +findByUsername(String) Optional~User~
        +findByEmail(String) Optional~User~
        +existsByUsername(String) Boolean
        +existsByEmail(String) Boolean
    }

    class TaskRepository {
        <<interface>>
        +findByUserId(Long) List~Task~
        +findByUserIdAndStatus(Long, TaskStatus) List~Task~
        +findByUserIdAndPriority(Long, TaskPriority) List~Task~
        +findByUserIdAndStatusAndPriority(Long, TaskStatus, TaskPriority) List~Task~
        +findByIdAndUserId(Long, Long) Optional~Task~
        +deleteByIdAndUserId(Long, Long) void
    }

    %% Security
    class JwtUtil {
        -String jwtSecret
        -long jwtExpiration
        +generateToken(Authentication) String
        +generateTokenFromUsername(String) String
        +getUsernameFromToken(String) String
        +validateToken(String) boolean
    }

    class JwtAuthenticationFilter {
        -JwtUtil jwtUtil
        -CustomUserDetailsService userDetailsService
        +doFilterInternal(HttpServletRequest, HttpServletResponse, FilterChain) void
        -parseJwt(HttpServletRequest) String
    }

    class CustomUserDetailsService {
        -UserRepository userRepository
        +loadUserByUsername(String) UserDetails
    }

    class SecurityConfig {
        -CustomUserDetailsService userDetailsService
        -JwtAuthenticationFilter jwtAuthenticationFilter
        +passwordEncoder() PasswordEncoder
        +authenticationProvider() DaoAuthenticationProvider
        +authenticationManager(AuthenticationConfiguration) AuthenticationManager
        +filterChain(HttpSecurity) SecurityFilterChain
        +corsConfigurationSource() CorsConfigurationSource
    }

    %% DTOs
    class LoginRequest {
        -String username
        -String password
    }

    class SignupRequest {
        -String username
        -String email
        -String password
    }

    class AuthResponse {
        -String token
        -String type
        -Long id
        -String username
        -String email
    }

    class TaskDTO {
        -Long id
        -String title
        -String description
        -TaskStatus status
        -TaskPriority priority
        -LocalDateTime createdAt
        -LocalDateTime updatedAt
        -Long userId
    }

    class ErrorResponse {
        -LocalDateTime timestamp
        -int status
        -String error
        -String message
        -String path
    }

    %% Exception Handler
    class GlobalExceptionHandler {
        +handleRuntimeException(RuntimeException, WebRequest) ResponseEntity
        +handleUsernameNotFoundException(UsernameNotFoundException, WebRequest) ResponseEntity
        +handleBadCredentialsException(BadCredentialsException, WebRequest) ResponseEntity
        +handleValidationExceptions(MethodArgumentNotValidException) ResponseEntity
        +handleGlobalException(Exception, WebRequest) ResponseEntity
    }

    %% Relations entre entités
    User "1" --o "0..*" Task : owns
    Task --> TaskStatus : uses
    Task --> TaskPriority : uses

    %% Relations Controllers-Services
    AuthController --> AuthService : uses
    TaskController --> TaskService : uses

    %% Relations Services-Repositories
    AuthService --> UserRepository : uses
    AuthService --> JwtUtil : uses
    TaskService --> TaskRepository : uses
    TaskService --> UserRepository : uses

    %% Relations Services-Entities
    AuthService --> User : manages
    TaskService --> Task : manages

    %% Relations Security
    JwtAuthenticationFilter --> JwtUtil : uses
    JwtAuthenticationFilter --> CustomUserDetailsService : uses
    CustomUserDetailsService --> UserRepository : uses
    SecurityConfig --> CustomUserDetailsService : uses
    SecurityConfig --> JwtAuthenticationFilter : uses

    %% Relations DTOs
    AuthController --> LoginRequest : receives
    AuthController --> SignupRequest : receives
    AuthController --> AuthResponse : returns
    TaskController --> TaskDTO : receives/returns
    TaskService --> TaskDTO : uses
```

## Description des Classes Principales

### Couche Entités (Model)

#### User
- **Responsabilité**: Représente un utilisateur enregistré
- **Annotations JPA**: `@Entity`, `@Table`, `@OneToMany`
- **Relation**: Un utilisateur possède plusieurs tâches

#### Task
- **Responsabilité**: Représente une tâche avec son statut et priorité
- **Annotations JPA**: `@Entity`, `@ManyToOne`
- **Relation**: Appartient à un seul utilisateur

### Couche Controllers (REST API)

#### AuthController
- **Path**: `/api/auth`
- **Endpoints**: signup, login
- **Responsabilité**: Gestion de l'authentification

#### TaskController
- **Path**: `/api/tasks`
- **Endpoints**: CRUD complet + filtrage + statistiques
- **Sécurité**: Protégé par JWT

### Couche Services (Business Logic)

#### AuthService
- **Responsabilité**: Logique d'authentification et création de comptes
- **Fonctions clés**: Encodage mot de passe, génération JWT

#### TaskService
- **Responsabilité**: Gestion des tâches avec vérification de propriété
- **Fonctions clés**: CRUD, filtrage, conversion DTO, statistiques

### Couche Repositories (Data Access)

#### UserRepository
- **Type**: JpaRepository
- **Méthodes personnalisées**: findByUsername, findByEmail, exists...

#### TaskRepository
- **Type**: JpaRepository
- **Méthodes personnalisées**: Filtrage par user, status, priority

### Couche Security

#### JwtUtil
- **Responsabilité**: Gestion complète des tokens JWT
- **Algorithme**: HS256 avec clé secrète

#### JwtAuthenticationFilter
- **Type**: OncePerRequestFilter
- **Responsabilité**: Intercepter les requêtes et valider les tokens

#### SecurityConfig
- **Responsabilité**: Configuration Spring Security
- **Features**: CORS, CSRF disabled, stateless sessions

## Patterns Utilisés

### 1. **Repository Pattern**
```
Controller → Service → Repository → Database
```

### 2. **DTO Pattern**
- Séparation entre entités JPA et objets de transfert
- Évite les références circulaires JSON
- Validation des données d'entrée

### 3. **Dependency Injection**
- Toutes les dépendances injectées via constructeur
- Favorise les tests unitaires

### 4. **MVC Pattern**
- **Model**: Entités User, Task
- **View**: Angular Frontend (séparé)
- **Controller**: AuthController, TaskController

### 5. **Filter Chain Pattern**
- JwtAuthenticationFilter dans la chaîne de filtres Spring Security

## Flux de Données

### Authentification
```
Client → AuthController → AuthService → UserRepository → DB
                              ↓
                          JwtUtil (génération token)
                              ↓
                        AuthResponse → Client
```

### Opérations sur les tâches (protégées)
```
Client (+ JWT) → JwtAuthenticationFilter → TaskController 
                       ↓                          ↓
              Validation JWT              TaskService
                                                 ↓
                                          TaskRepository → DB
```
