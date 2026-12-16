import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { useLoaderData, useRevalidator } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import { formatDate, formatPrice, formatTime } from "../utils/formatter";

const statusText = {
  paid: {
    heading: "Payment successful",
    message: (name) => `Thank you, ${name}! Your tickets are ready.`,
  },
  pending: {
    heading: "Payment processing",
    message: (name) =>
      `Thank you, ${name}! We're waiting for the payment confirmation. This usually takes a few seconds.`,
  },
  cancelled: {
    heading: "Order cancelled",
    message: () => "This order was cancelled. No tickets were issued.",
  },
};

const OrderConfirmation = () => {
  const order = useLoaderData();
  const revalidator = useRevalidator();
  const event = order.event;
  const text = statusText[order.status] ?? statusText.pending;

  const details = [
    ["Order number", order.orderNumber],
    ["Event", event?.title ?? "Unknown event"],
    ["Date", event ? formatDate(event.doorsOpenAt) : "Unknown"],
    ["Doors open", event ? formatTime(event.doorsOpenAt) : "Unknown"],
    ["Venue", event ? `${event.venue}, ${event.city}` : "Unknown"],
    ["Tickets", order.quantity],
    ["Total paid", formatPrice(order.totalPriceCents)],
  ];

  return (
    <Container
      sx={{
        my: { xs: 4, md: 10 },
        bgcolor: "rgba(21, 20, 20, 0.6)",
        backdropFilter: "blur(8px)",
        border: 1,
        borderColor: "rgba(223, 8, 26, 0.3)",
        maxWidth: 800,
        borderRadius: 3,
        p: { xs: 3, md: 5 },
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        {text.heading}
      </Typography>
      <Typography sx={{ mb: 4, color: "text.secondary" }}>
        {text.message(order.name)}
      </Typography>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        sx={{ alignItems: { xs: "stretch", md: "center" } }}
      >
        <Box
          component="dl"
          sx={{
            flex: 1,
            m: 0,
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            columnGap: 3,
            rowGap: 1.5,
          }}
        >
          {details.map(([label, value]) => (
            <Box key={label} sx={{ display: "contents" }}>
              <Typography component="dt" sx={{ color: "text.secondary" }}>
                {label}
              </Typography>
              <Typography component="dd" sx={{ m: 0, fontWeight: 500 }}>
                {value}
              </Typography>
            </Box>
          ))}
        </Box>

        {order.status === "paid" && (
          <Stack spacing={1.5} sx={{ alignItems: "center" }}>
            <QRCodeSVG
              value={`${window.location.origin}/checkin/${order.orderNumber}`}
              title="Ticket QR code"
              marginSize={4}
              size={220}
            />
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Show this code at the entrance
            </Typography>
          </Stack>
        )}
      </Stack>

      {order.status === "pending" && (
        <Button
          variant="outlined"
          onClick={() => revalidator.revalidate()}
          disabled={revalidator.state === "loading"}
          sx={{ mt: 4 }}
        >
          {revalidator.state === "loading" ? "Checking..." : "Refresh status"}
        </Button>
      )}
    </Container>
  );
};

export default OrderConfirmation;