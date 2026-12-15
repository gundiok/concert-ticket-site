import { Button, Container, Typography } from "@mui/material";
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
    <Container>
      <Typography sx={{ color, fontWeight: "bold" }} variant="h2">
        {orderStatus}
      </Typography>

      {order.checkedIn && (
        <Typography>
          Checked in at {formatTime(order.checkedIn)},{" "}
          {formatDate(order.checkedIn)}
        </Typography>
      )}

      <Typography>{orderNumber}</Typography>

      <Typography>Name: {order.name}</Typography>
      <Typography>Tickets: {order.quantity}</Typography>
      <Typography>Event: {order.event?.title ?? "Unknown event"}</Typography>
      <Typography>
        Doors Open at:{" "}
        {order.event?.doorsOpenAt
          ? `${formatTime(order.event.doorsOpenAt)},  ${formatDate(order.event.doorsOpenAt)}`
          : "Unknown"}
      </Typography>
      {orderStatus === "VALID" && (
        <Form method="post">
          <Button variant="contained" type="submit" color="success">
            Check in
          </Button>
        </Form>
      )}
    </Container>
  );
};

export default CheckIn;
