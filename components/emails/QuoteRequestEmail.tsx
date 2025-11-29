import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
} from "@react-email/components";
import * as React from "react";

interface QuoteRequestEmailProps {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  commodity: string;
  quantity: string;
  shippingTerms: string;
  message: string;
}

export const QuoteRequestEmail = ({
  name,
  company,
  email,
  whatsapp,
  commodity,
  quantity,
  shippingTerms,
  message,
}: QuoteRequestEmailProps) => (
  <Html>
    <Head />
    <Preview>New Quote Request from {company}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New Quote Request</Heading>
        <Text style={text}>
          You have received a new quote request from <strong>{name}</strong> at{" "}
          <strong>{company}</strong>.
        </Text>
        <Hr style={hr} />
        <Section style={section}>
          <Text style={label}>Commodity:</Text>
          <Text style={value}>{commodity}</Text>

          <Text style={label}>Quantity:</Text>
          <Text style={value}>{quantity}</Text>

          <Text style={label}>Shipping Terms:</Text>
          <Text style={value}>{shippingTerms}</Text>
        </Section>
        <Hr style={hr} />
        <Section style={section}>
          <Heading as="h3" style={h3}>
            Contact Details
          </Heading>
          <Text style={text}>Email: {email}</Text>
          <Text style={text}>WhatsApp: {whatsapp}</Text>
        </Section>
        <Hr style={hr} />
        <Section style={section}>
          <Heading as="h3" style={h3}>
            Additional Message
          </Heading>
          <Text style={text}>
            {message || "No additional message provided."}
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  textAlign: "center" as const,
  margin: "30px 0",
};

const h3 = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "10px 0",
};

const text = {
  color: "#333",
  fontSize: "16px",
  lineHeight: "24px",
  textAlign: "left" as const,
};

const section = {
  padding: "0 20px",
};

const label = {
  color: "#666",
  fontSize: "14px",
  fontWeight: "bold",
  marginBottom: "4px",
};

const value = {
  color: "#333",
  fontSize: "16px",
  marginBottom: "16px",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "20px 0",
};

export default QuoteRequestEmail;
