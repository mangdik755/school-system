import axios from "axios";

const CLIENT_1_WEBHOOK = process.env.CLIENT_1_WEBHOOK;
const CLIENT_2_WEBHOOK = process.env.CLIENT_2_WEBHOOK;

export const notifyClients = async (payload) => {
  try {
    const { student } = payload;

    if (!student) return;

    if (student.gender?.toLowerCase() === "male" && CLIENT_1_WEBHOOK) {
      await axios.post(CLIENT_1_WEBHOOK, payload);
      console.log("Sent to Client Male");
    }

    if (student.gender?.toLowerCase() === "female" && CLIENT_2_WEBHOOK) {
      await axios.post(CLIENT_2_WEBHOOK, payload);
      console.log("Sent to Client Female");
    }

  } catch (error) {
    console.log("Webhook Error:", error.message);
  }
};
