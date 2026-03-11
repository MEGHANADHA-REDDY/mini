# UML Diagrams for Next-Gen Product Review System

## 1. Class Diagram (Data Models)
This diagram represents the schema definitions and relationships in the MongoDB database.

```mermaid
classDiagram
    class User {
        +ObjectId _id
        +String name
        +String email
        +String password
        +String avatar
        +Date createdAt
        +Date updatedAt
    }

    class Product {
        +ObjectId _id
        +String name
        +String description
        +Number price
        +String[] images
        +Number averageRating
        +Number totalReviews
        +Object ratingDistribution
        +String aiFeedback
        +Boolean aiFeedbackGenerated
        +calculateAverageRating()
    }

    class Review {
        +ObjectId _id
        +ObjectId product
        +ObjectId user
        +Number rating
        +String title
        +String review
        +String[] pros
        +String[] cons
        +Boolean wouldRecommend
        +String[] images
        +Number helpfulCount
        +Boolean verifiedPurchase
        +Date createdAt
    }

    User "1" --> "*" Review : writes
    Product "1" --> "*" Review : has
```

## 2. Use Case Diagram
This diagram illustrates the interactions between users and the system.

```mermaid
usecaseDiagram
    actor "Guest User" as Guest
    actor "Registered User" as User

    package "Product Review System" {
        usecase "View Product List" as UC1
        usecase "View Product Details" as UC2
        usecase "Read Reviews" as UC3
        usecase "Filter Reviews" as UC4
        usecase "Register / Login" as UC5
        usecase "Write Review" as UC6
        usecase "Upload Images" as UC7
        usecase "Rate Product" as UC8
        usecase "Vote Helpful" as UC9
    }

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Guest --> UC4
    Guest --> UC5

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC6
    User --> UC9

    UC6 ..> UC7 : <<include>>
    UC6 ..> UC8 : <<include>>
```

## 3. Sequence Diagram (Submit Review)
This diagram shows the flow of submitting a new review.

```mermaid
sequenceDiagram
    participant User
    participant Frontend as React Client
    participant API as Express API
    participant DB as MongoDB

    User->>Frontend: Clicks "Write a Review"
    Frontend-->>User: Opens Review Modal
    User->>Frontend: Fills form (Rating, Text, Pros/Cons, Images)
    User->>Frontend: Clicks Submit
    Frontend->>API: POST /api/reviews
    activate API
    API->>API: Validate Token & Input
    API->>DB: Save Review Document
    activate DB
    DB-->>API: Review Saved
    deactivate DB
    API->>DB: Update Product Stats (Avg Rating)
    activate DB
    DB-->>API: Stats Updated
    deactivate DB
    API-->>Frontend: 201 Created (Review Data)
    deactivate API
    Frontend-->>User: Show Success Message
    Frontend->>Frontend: Update Review List (State)
```

## 4. Component Diagram
This diagram displays the high-level structural components of the application.

```mermaid
componentDiagram
    package "Frontend (Vite/React)" {
        [App.jsx] --> [ProductList]
        [App.jsx] --> [ProductDetail]
        [ProductDetail] --> [ReviewList]
        [ProductDetail] --> [ReviewForm]
        [ReviewList] --> [ReviewCard]
        [ReviewList] --> [RatingSnapshot]
    }

    package "Backend (Node/Express)" {
        [Server.js] --> [Routes]
        [Routes] --> [Controllers]
        [Controllers] --> [Models]
        [Models] --> [MongoDB Atlas]
    }

    [ReviewForm] ..> [Routes] : HTTP POST
    [ProductList] ..> [Routes] : HTTP GET
```
