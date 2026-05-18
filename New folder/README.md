# The Global Kitchen API

A RESTful Node.js API for managing recipes, built with Express, MongoDB, and Mongoose.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose ODM
- dotenv
- nodemon (development)

## Installation

```bash
git clone <your-repo-url>
cd "New folder"
npm install
```

Create a `.env` file in the project root with the following values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/global_kitchen
```

## Running the API

```bash
npm run dev
```

The API should be available at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/recipes` | Retrieve all recipes (supports `category` filter) |
| POST | `/recipes` | Create a new recipe |
| GET | `/recipes/:id` | Retrieve a single recipe by ID |
| PATCH | `/recipes/:id` | Update specific recipe fields |
| DELETE | `/recipes/:id` | Delete a recipe by ID |

