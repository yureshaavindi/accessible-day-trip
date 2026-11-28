# TravelEase LK backend

Node.js and Express API for the TravelEase LK accessibility-aware destination baseline.

## Local setup

```bash
cd backend
cp .env.example .env
npm install
npm start
```

The API listens on `http://localhost:4000` by default. The backend does not require a database. Destination records are stored in [data/destinations.json](./data/destinations.json).

Useful commands:

```bash
npm test
npm run build
```

## Environment variables

```env
PORT=4000
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

`CORS_ORIGIN` accepts a comma-separated list of allowed origins or `*`. The default allows the Vite frontend at `http://localhost:5173`. Railway can provide `PORT` at runtime; the included [Procfile](./Procfile) runs `npm start`.

## API contract

Base URL: `http://localhost:4000/api`

### `GET /health`

Response `200`:

```json
{
  "status": "ok",
  "service": "travelease-lk-backend"
}
```

### `GET /destinations`

Optional query parameters:

- `budget`: `low`, `medium`, or `high`
- `category`: `beach`, `surfing`, `nature`, `scenic`, `hiking`, `heritage`, `culture`, `coast`, `history`, or `wildlife`

Response `200`:

```json
{
  "data": [
    {
      "id": "ella",
      "name": "Ella",
      "region": "Uva Province",
      "summary": "A hill-country town surrounded by cloud forests, tea plantations and views through Ella Gap.",
      "categories": ["scenic", "nature", "hiking"],
      "budgetLevel": "medium",
      "accessibility": {
        "stepFreeAccess": "unknown",
        "wheelchairAccess": "unknown",
        "accessibleToilets": "unknown"
      },
      "localServices": [],
      "transportation": [],
      "sources": []
    }
  ]
}
```

`localServices`, `transportation`, and `sources` contain source-attributed objects in the dataset. No image URL is currently included because a suitable license could not be verified.

The additional metadata object shapes are:

```json
{
  "localServices": [
    {
      "name": "Whale-watching operators",
      "note": "Verify operator safety, availability and current conditions before booking.",
      "source": "https://www.srilanka.travel/attractions/mirissa"
    }
  ],
  "transportation": [
    {
      "mode": "train",
      "note": "Confirm current routes and times before travel.",
      "source": "https://www.srilanka.travel/getting-around"
    }
  ]
}
```

### `GET /destinations/:id`

Known IDs are `arugam-bay`, `ella`, `galle-fort`, `sigiriya`, `kandy`, and `mirissa`.

Response `200`: `{ "data": <destination> }`

Missing IDs return `404`:

```json
{ "error": "Destination not found" }
```

### `POST /recommendations`

Request body:

```json
{
  "budget": "medium",
  "accessibilityNeeds": ["step-free"],
  "interests": ["beach", "nature"],
  "limit": 10
}
```

All properties are optional. Accessibility values are `step-free`, `wheelchair`, and `accessible-toilets`. A destination matches an accessibility request only when its corresponding field is explicitly `"yes"`; `"unknown"` does not count as a match.

Response `200`:

```json
{
  "data": [
    {
      "destination": { "id": "arugam-bay" },
      "matchScore": 75,
      "explanation": "Matches the medium budget. Matches interests: beach."
    }
  ],
  "meta": { "count": 1 }
}
```

The actual `destination` value is the complete destination object. Scores are integers from `0` to `100`, ordered highest first, then alphabetically by destination name. A supplied budget filters candidates to that budget level.

## Errors

Errors use this shape:

```json
{ "error": "human-readable message" }
```

The API uses `400` for invalid input or malformed JSON, `403` for rejected CORS origins, `404` for missing routes or destinations, and `500` for unexpected server errors.

## Data and sourcing

Destination descriptions and transport/service notes use Sri Lanka Tourism or UNESCO source links stored with each record. Accessibility remains `unknown` unless a source directly verifies it. Budget levels are application metadata, not quoted prices.
