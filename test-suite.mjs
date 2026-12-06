import { validateAndSanitizeCn, validateContactForm } from "./lib/validation.js";
import { rateLimit } from "./lib/rate-limit.js";
import { trackShipment, getTrackingProvider } from "./lib/tracking/tracking-provider.js";

async function runTests() {
  console.log("=================================================");
  console.log("RUNNING TCSTRACKING.GROUP AUTOMATED TEST SUITE");
  console.log("=================================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition, testName) {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName}`);
      failed++;
    }
  }

  // 1. Validation Tests
  console.log("--- 1. Input Validation Tests ---");
  const validCn = validateAndSanitizeCn(" 770-123-4561 ");
  assert(validCn.isValid && validCn.sanitizedCn === "7701234561", "Sanitize removes hyphens & whitespace");

  const emptyCn = validateAndSanitizeCn("   ");
  assert(!emptyCn.isValid && emptyCn.errorMessage.includes("valid TCS CN number"), "Rejects empty CN string");

  const shortCn = validateAndSanitizeCn("123");
  assert(!shortCn.isValid && shortCn.errorMessage.includes("between 8 and 15 digits"), "Rejects too-short CN (<6 chars)");

  const maliciousCn = validateAndSanitizeCn("77012<script>alert(1)</script>");
  assert(!maliciousCn.isValid && maliciousCn.errorMessage.includes("invalid characters"), "Rejects XSS/special characters");

  // 2. Contact Validation Tests
  console.log("\n--- 2. Contact Form Validation Tests ---");
  const validContact = validateContactForm({
    name: "Ahmad Khan",
    email: "ahmad@example.com",
    subject: "Courier Status Inquiry",
    message: "This is a detailed inquiry message regarding delivery procedures.",
  });
  assert(validContact.isValid, "Accepts valid contact form submission");

  const invalidContact = validateContactForm({
    name: "",
    email: "invalid-email",
    subject: "Hi",
    message: "Short",
  });
  assert(!invalidContact.isValid && invalidContact.errors.email && invalidContact.errors.name, "Flags missing fields & bad email");

  // 3. Rate Limiter Tests
  console.log("\n--- 3. Rate Limiter Tests ---");
  const rlKey = "test_ip_" + Date.now();
  const rl1 = rateLimit(rlKey, 3, 60000);
  assert(rl1.success && rl1.remaining === 2, "First rate limit request succeeds");
  rateLimit(rlKey, 3, 60000);
  rateLimit(rlKey, 3, 60000);
  const rlExceeded = rateLimit(rlKey, 3, 60000);
  assert(!rlExceeded.success && rlExceeded.remaining === 0, "Exceeding rate limit is blocked");

  // 4. Tracking Provider & Adapter Tests
  console.log("\n--- 4. Tracking Provider Adapter Tests ---");
  const provider = getTrackingProvider();
  assert(provider.isMock === true, "Provider factory correctly defaults to MockTrackingProvider in dev/demo");

  // Test Delivered Scenario (ending in 1)
  const resDelivered = await trackShipment("7701234561");
  assert(
    resDelivered.success &&
      resDelivered.data.status === "DELIVERED" &&
      resDelivered.data.isMock === true &&
      resDelivered.data.checkpoints.length === 6,
    "Track 7701234561 returns DELIVERED status with 6 checkpoints & mock notice"
  );

  // Test Out for Delivery Scenario (ending in 4)
  const resOut = await trackShipment("7705551234");
  assert(
    resOut.success &&
      resOut.data.status === "OUT_FOR_DELIVERY" &&
      resOut.data.destinationCity === "Peshawar",
    "Track 7705551234 returns OUT_FOR_DELIVERY with destination Peshawar"
  );

  // Test In Transit Scenario (ending in 9)
  const resTransit = await trackShipment("7709876549");
  assert(
    resTransit.success &&
      resTransit.data.status === "IN_TRANSIT" &&
      resTransit.data.originCity === "Faisalabad",
    "Track 7709876549 returns IN_TRANSIT with origin Faisalabad"
  );

  // Test Not Found Scenario (0000000000)
  const resNotFound = await trackShipment("0000000000");
  assert(
    !resNotFound.success && resNotFound.error.code === "SHIPMENT_NOT_FOUND",
    "Track 0000000000 returns SHIPMENT_NOT_FOUND"
  );

  // Test Provider Down Scenario (9999999999)
  const resDown = await trackShipment("9999999999");
  assert(
    !resDown.success && resDown.error.code === "PROVIDER_UNAVAILABLE",
    "Track 9999999999 handles upstream failure with PROVIDER_UNAVAILABLE"
  );

  console.log("\n=================================================");
  console.log(`TEST SUMMARY: ${passed} Passed, ${failed} Failed`);
  console.log("=================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error("Test execution threw unhandled exception:", err);
  process.exit(1);
});
