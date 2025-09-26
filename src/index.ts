import {
  NotifiNodeClient,
  createGraphQLClient,
  createNotifiSubscriptionService,
  createNotifiService,
  createDataplaneClient,
} from "@notifi-network/notifi-node";

async function main() {
  try {
    // Create necessary services
    const gqlClient = createGraphQLClient("Production");
    const subService = createNotifiSubscriptionService("Production");
    const notifiService = createNotifiService(gqlClient, subService);
    const dpapiService = createDataplaneClient("Production");

    // Create NotifiNodeClient instance
    const client = new NotifiNodeClient(notifiService, dpapiService);

    // Log in using service credentials
    const loginResult = await client.logIn({
      sid: "your-sid",
      secret: "your-secret",
    });

    console.log("Login successful:", loginResult);
    const clientState = client.status;
    console.log("Client state:", clientState);
  } catch (error) {
    console.error("Error during login:", error);
  }
}

main().catch(console.error);
