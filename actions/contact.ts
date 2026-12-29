"use server";

import { getLocale } from "next-intl/server";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.EMAIL_API_KEY);

type ContactBody = {
  name: string;
  email: string;
  message: string;
};

export async function SendEmail(variables: ContactBody) {
  const { error } = await resend.emails.send({
    from: `Mein Portfolio - ${variables.name} <contact@anas-attoum.com>`,
    to: "contact@anas-attoum.com",
    template: {
      id: process.env.EMAIL_API_ID!,
      variables: variables,
    },
  });

  if (error) {
    return NextResponse.json({ status: 500 });
  }

  await SendWelcomeEmail(variables);
}

export async function SendWelcomeEmail(variables: ContactBody) {
  const locale = await getLocale();
  
  const { error } = await resend.emails.send({
    from: `Anas Attoum <contact@anas-attoum.com>`,
    to: variables.email,
    template: {
      id: process.env[`EMAIL_WELCOME_API_ID_${locale.toLocaleUpperCase()}`]!,
      variables: { name: variables.name },
    },
  });

  if (error) {
    return NextResponse.json({ status: 500 });
  }
}
