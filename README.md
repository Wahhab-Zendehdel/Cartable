# Random Personal Data API

Simple NestJS REST API that returns random personal data with a GET request.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

## Endpoint

```http
GET http://localhost:3000/personal-data
```

Example response:

```json
{
  "id": "b6502628-8f3d-4ca2-bb27-ad9f7633f004",
  "firstName": "Sara",
  "lastName": "Ahmadi",
  "email": "sara.ahmadi441@example.com",
  "phone": "09123456789",
  "age": 32,
  "gender": "female",
  "address": {
    "street": "42 Main St",
    "city": "Tehran",
    "country": "Iran",
    "postalCode": "1234567890"
  }
}
```
