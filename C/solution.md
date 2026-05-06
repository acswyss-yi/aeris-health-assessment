# Xero API Scenario Questions

## C1. How would you prove that our Xero API connection is working before checking invoices?

Using Postman making a GET request to the `/connections` endpoint, if needed with the Bearer Access Token, I can verify that the token is valid. 
If successful, it returns an array of connected tenants (organizations) and their tenantIds.

---

## C2. If `/connections` works but `GET /Invoices` fails, what would you check?

If /connections works (meaning the access token is valid), but the Invoices endpoint fails, the issue usually lies in authorization or request formatting. I would check the following:

* HTTP Status Code
* correct `xero-tenant-id`
* OAuth scopes
* token expiration
* invoice endpoint URL
* request headers
* user permissions
* API rate limits
* error response body

---

## C3. What endpoint would you call to check invoices?

```http
GET /Invoices
```

Full URL:

```http
https://api.xero.com/api.xro/2.0/Invoices
```

---

## C4. How would you check one specific invoice?

Use:

```http
GET /Invoices/{InvoiceID}
```

Or:

```http
GET /Invoices?InvoiceNumber=INV-1001
```

---

## C5. If the invoice API returns 429, how should the backend handle it?

429 means too many requests.

Backend handling:

* Read the Retry-After Header
* Implement a Pause/Sleep 
* retry with exponential backoff: wait 2 seconds, retry; if fail, wait 4 seconds, retry; then 8
* Message Queuing 
