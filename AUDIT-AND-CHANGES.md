# Update and Audit Notes

## Changes applied
- Added the supplied logo at `public/images/tcs-logo.png` and wired it into the site header.
- Corrected the CSS custom properties so the global palette is red/white rather than blue.
- Replaced the generic TCS adapter template with the documented TCS Tracking API request shape:
  GET `/tracking/api/Tracking/GetDynamicTrackDetail?consignee=CN`
  Authorization: Bearer token.
- Maps documented `shipmentinfo` and `deliveryinfo` response arrays into the site's tracking result model.
- Mock tracking is now permitted only when `TRACKING_PROVIDER=mock` and `NODE_ENV` is not production. Production without an explicit TCS provider returns a configuration error instead of fabricated sample tracking.
- Updated `.env.example` to use `TCS_API_BEARER_TOKEN`.

## Still required before live tracking
- Obtain the TCS-issued Bearer Token and production/UAT authorization.
- Verify the actual account's API response and permissions with a valid TCS CN number.
- Confirm the exact response shape against the subscribed API version; the adapter follows the published TCS API User Guide.
- Configure a shared/distributed rate limiter for multi-instance production hosting; the included in-memory limiter is process-local.
- The contact form currently has no configured email delivery provider; connect an email service before claiming messages are delivered.
- Build/test must be run in an environment with npm dependencies installed.

## Official documentation used
- TCS API User Guide: https://envio.tcscourier.com/COD-API-UserManual.pdf
- TCS Developer Portal docs: https://developer.tcscourier.com/doc

## TrackEase integration update
- Added `TrackEaseProvider` using the PHP sample request shape supplied in chat: POST `/tcs-courier/{tracking_number}`, JSON `{}`, RapidAPI host/key headers.
- Added provider selection `TRACKING_PROVIDER=trackease`.
- Added server-only `RAPIDAPI_KEY` environment variable.
- Response mapper supports common event/status keys and refuses to fabricate a successful tracking result when no recognizable status/events are returned.
- A newly rotated RapidAPI key is required because the key pasted earlier was exposed in conversation.
- A real TCS CN number and successful provider response are still required to validate the actual TrackEase response schema.
