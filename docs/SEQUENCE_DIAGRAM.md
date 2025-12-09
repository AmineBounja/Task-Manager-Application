# Diagrammes de Séquence - Task Manager

## 1. Inscription d'un Utilisateur (Signup)

```mermaid
sequenceDiagram
    actor User
    participant Angular
    participant AuthController
    participant AuthService
    participant UserRepository
    participant PasswordEncoder
    participant JwtUtil
    participant Database

    User->>Angular: Remplit formulaire d'inscription
    Angular->>Angular: Validation côté client
    Angular->>AuthController: POST /api/auth/signup<br/>{username, email, password}
    
    AuthController->>AuthService: signup(SignupRequest)
    
    AuthService->>UserRepository: existsByUsername(username)
    UserRepository->>Database: SELECT FROM users WHERE username=?
    Database-->>UserRepository: false
    UserRepository-->>AuthService: false
    
    AuthService->>UserRepository: existsByEmail(email)
    UserRepository->>Database: SELECT FROM users WHERE email=?
    Database-->>UserRepository: false
    UserRepository-->>AuthService: false
    
    AuthService->>PasswordEncoder: encode(password)
    PasswordEncoder-->>AuthService: encodedPassword
    
    AuthService->>UserRepository: save(User)
    UserRepository->>Database: INSERT INTO users...
    Database-->>UserRepository: User saved
    UserRepository-->>AuthService: User
    
    AuthService->>AuthService: authenticate(username, password)
    AuthService->>JwtUtil: generateToken(authentication)
    JwtUtil-->>AuthService: JWT token
    
    AuthService-->>AuthController: AuthResponse{token, id, username, email}
    AuthController-->>Angular: 200 OK + AuthResponse
    
    Angular->>Angular: Stocke token dans localStorage
    Angular->>User: Redirection vers /dashboard
```

## 2. Connexion d'un Utilisateur (Login)

```mermaid
sequenceDiagram
    actor User
    participant Angular
    participant AuthController
    participant AuthService
    participant AuthenticationManager
    participant CustomUserDetailsService
    participant UserRepository
    participant PasswordEncoder
    participant JwtUtil
    participant Database

    User->>Angular: Saisit username et password
    Angular->>AuthController: POST /api/auth/login<br/>{username, password}
    
    AuthController->>AuthService: login(LoginRequest)
    AuthService->>AuthenticationManager: authenticate(username, password)
    
    AuthenticationManager->>CustomUserDetailsService: loadUserByUsername(username)
    Custom UserDetailsService->>UserRepository: findByUsername(username)
    UserRepository->>Database: SELECT FROM users WHERE username=?
    Database-->>UserRepository: User found
    UserRepository-->>CustomUserDetailsService: User
    CustomUserDetailsService-->>AuthenticationManager: UserDetails
    
    AuthenticationManager->>PasswordEncoder: matches(rawPassword, encodedPassword)
    PasswordEncoder-->>AuthenticationManager: true
    
    AuthenticationManager-->>AuthService: Authentication
    
    AuthService->>JwtUtil: generateToken(authentication)
    JwtUtil-->>AuthService: JWT token
    
    AuthService->>UserRepository: findByUsername(username)
    UserRepository->>Database: SELECT FROM users WHERE username=?
    Database-->>UserRepository: User
    UserRepository-->>AuthService: User
    
    AuthService-->>AuthController: AuthResponse{token, id, username, email}
    AuthController-->>Angular: 200 OK + AuthResponse
    
    Angular->>Angular: Stocke token dans localStorage
    Angular->>User: Redirection vers /dashboard
```

## 3. Création d'une Tâche

```mermaid
sequenceDiagram
    actor User
    participant Angular
    participant JwtInterceptor
    participant JwtAuthFilter
    participant TaskController
    participant TaskService
    participant TaskRepository
    participant UserRepository
    participant SecurityContext
    participant Database

    User->>Angular: Clique "Nouvelle tâche"
    User->>Angular: Remplit le formulaire
    Angular->>JwtInterceptor: POST /api/tasks + data
    JwtInterceptor->>JwtInterceptor: Ajoute header Authorization: Bearer {token}
    JwtInterceptor->>JwtAuthFilter: Request with JWT
    
    JwtAuthFilter->>JwtAuthFilter: parseJwt(request)
    JwtAuthFilter->>JwtAuthFilter: validateToken(jwt)
    JwtAuthFilter->>JwtAuthFilter: getUsernameFromToken(jwt)
    JwtAuthFilter->>SecurityContext: setAuthentication()
    JwtAuthFilter->>TaskController: Request autorisée
    
    TaskController->>TaskService: createTask(TaskDTO)
    TaskService->>SecurityContext: getAuthentication()
    SecurityContext-->>TaskService: username
    
    TaskService->>UserRepository: findByUsername(username)
    UserRepository->>Database: SELECT FROM users WHERE username=?
    Database-->>UserRepository: User
    UserRepository-->>TaskService: User
    
    TaskService->>TaskService: Créer Task entity
    TaskService->>TaskRepository: save(Task)
    TaskRepository->>Database: INSERT INTO tasks...
    Database-->>TaskRepository: Task saved
    TaskRepository-->>TaskService: Task
    
    TaskService->>TaskService: convertToDTO(Task)
    TaskService-->>TaskController: TaskDTO
    TaskController-->>Angular: 201 CREATED + TaskDTO
    Angular->>Angular: Rafraîchit la liste
    Angular->>User: Affiche message succès
```

## 4. Récupération des Tâches avec Filtres

```mermaid
sequenceDiagram
    actor User
    participant Angular
    participant JwtInterceptor
    participant JwtAuthFilter
    participant TaskController  
    participant TaskService
    participant TaskRepository
    participant UserRepository
    participant Database

    User->>Angular: Sélectionne filtres (status, priority)
    Angular->>JwtInterceptor: GET /api/tasks?status=TODO&priority=HIGH
    JwtInterceptor->>JwtInterceptor: Ajoute JWT header
    JwtInterceptor->>JwtAuthFilter: Request
    JwtAuthFilter->>JwtAuthFilter: Valide JWT et authentifie
    JwtAuthFilter->>TaskController: Request autorisée
    
    TaskController->>TaskService: getAllTasks(status=TODO, priority=HIGH)
    TaskService->>TaskService: getCurrentUser()
    TaskService->>UserRepository: findByUsername(username)
    UserRepository->>Database: SELECT FROM users...
    Database-->>UserRepository: User
    UserRepository-->>TaskService: User
    
    TaskService->>TaskRepository: findByUserIdAndStatusAndPriority(userId, status, priority)
    TaskRepository->>Database: SELECT FROM tasks<br/>WHERE user_id=? AND status=? AND priority=?
    Database-->>TaskRepository: List<Task>
    TaskRepository-->>TaskService: List<Task>
    
    TaskService->>TaskService: Convert to DTOs
    TaskService-->>TaskController: List<TaskDTO>
    TaskController-->>Angular: 200 OK + List<TaskDTO>
    Angular->>User: Affiche tâches filtrées
```

## 5. Suppression d'une Tâche

```mermaid
sequenceDiagram
    actor User
    participant Angular
    participant JwtInterceptor
    participant TaskController
    participant TaskService
    participant TaskRepository
    participant Database

    User->>Angular: Clique sur bouton supprimer
    Angular->>Angular: Affiche confirmation
    User->>Angular: Confirme suppression
    
    Angular->>JwtInterceptor: DELETE /api/tasks/{id}
    JwtInterceptor->>JwtInterceptor: Ajoute JWT header
    JwtInterceptor->>TaskController: Request (après validation JWT)
    
    TaskController->>TaskService: deleteTask(id)
    TaskService->>TaskService: getCurrentUser()
    TaskService->>TaskRepository: findByIdAndUserId(id, userId)
    TaskRepository->>Database: SELECT FROM tasks<br/>WHERE id=? AND user_id=?
    
    alt Task trouvée
        Database-->>TaskRepository: Task
        TaskRepository-->>TaskService: Task
        TaskService->>TaskRepository: delete(Task)
        TaskRepository->>Database: DELETE FROM tasks WHERE id=?
        Database-->>TaskRepository: Success
        TaskRepository-->>TaskService: void
        TaskService-->>TaskController: void
        TaskController-->>Angular: 204 NO CONTENT
        Angular->>Angular: Retire tâche de la liste
        Angular->>User: Affiche message succès
    else Task non trouvée
        Database-->>TaskRepository: null
        TaskRepository-->>TaskService: Exception
        TaskService-->>TaskController: RuntimeException
        TaskController-->>Angular: 404 NOT FOUND
        Angular->>User: Affiche message erreur
    end
```

## 6. Récupération des Statistiques

```mermaid
sequenceDiagram
    actor User
    participant Angular
    participant TaskController
    participant TaskService
    participant TaskRepository
    participant Database

    User->>Angular: Accède au Dashboard
    Angular->>TaskController: GET /api/tasks/statistics (+ JWT)
    
    TaskController->>TaskService: getStatistics()
    TaskService->>TaskService: getCurrentUser()
    TaskService->>TaskRepository: findByUserId(userId)
    TaskRepository->>Database: SELECT FROM tasks WHERE user_id=?
    Database-->>TaskRepository: List<Task>
    TaskRepository-->>TaskService: List<Task>
    
    TaskService->>TaskService: Calcule statistiques:<br/>- Total<br/>- Par statut (TODO, IN_PROGRESS, DONE)<br/>- Par priorité (LOW, MEDIUM, HIGH)
    TaskService-->>TaskController: TaskStatistics
    TaskController-->>Angular: 200 OK + TaskStatistics
    Angular->>User: Affiche cartes statistiques
```

## Légende

- **Participant**: Composant du système
- **→**: Appel synchrone
- **-->>**: Retour de réponse
- **alt/else**: Branchement conditionnel
- **loop**: Boucle
