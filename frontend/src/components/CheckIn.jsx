import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Form, useLoaderData } from "react-router";
import { formatDate, formatTime } from "../utils/formatter";

const CheckIn = () => {
  const order = useLoaderData();
  const orderNumber = order.orderNumber;

  let orderStatus;
  let color;

  if (order.status !== "paid") {
    orderStatus = "NOT PAID";
    color = "warning.main";
  } else if (order.checkedIn !== null) {
    orderStatus = "ALREADY USED";
    color = "error.main";
  } else {
    orderStatus = "VALID";
    color = "success.main";
  }

  return (
    <Container sx={{ maxWidth: 480, my: { xs: 3, md: 8 } }}>
      <Box
        sx={{
          border: 2,
          borderColor: color,
          borderRadius: 3,
          p: { xs: 3, md: 4 },
          bgcolor: "rgba(21, 20, 20, 0.6)",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          sx={{
            color,
            fontWeight: "bold",
            fontSize: { xs: "2.5rem", sm: "3.5rem" },
          }}
        >
          {orderStatus}
        </Typography>

        {order.checkedIn && (
          <Typography sx={{ color: "text.secondary", mt: 1 }}>
            Checked in at {formatTime(order.checkedIn)},{" "}
            {formatDate(order.checkedIn)}
          </Typography>
        )}

        <Stack spacing={1} sx={{ mt: 3, textAlign: "left" }}>
          <Typography variant="h6" component="p">
            {order.name}
          </Typography>
          <Typography>Tickets: {order.quantity}</Typography>
          <Typography>Event: {order.event?.title ?? "Unknown event"}</Typography>
          <Typography>
            Doors open at:{" "}
            {order.event?.doorsOpenAt
              ? `${formatTime(order.event.doorsOpenAt)}, ${formatDate(order.event.doorsOpenAt)}`
              : "Unknown"}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Order {orderNumber}
          </Typography>
        </Stack>

        {orderStatus === "VALID" && (
          <Form method="post">
            <Button
              variant="contained"
              type="submit"
              color="success"
              size="large"
              fullWidth
              sx={{ mt: 4, py: 1.5 }}
            >
              Check in
            </Button>
          </Form>
        )}
      </Box>
    </Container>
  );
};

export default CheckIn;