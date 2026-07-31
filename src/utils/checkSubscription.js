export async function checkSubscription(ctx) {
  try {
    const member = await ctx.api.getChatMember(
      process.env.CHANNEL_USERNAME,
      ctx.from.id
    );

    console.log(member);

    return ["member", "administrator", "creator"].includes(member.status);
  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);

    console.error("DESCRIPTION:");
    console.error(error.description);

    console.error("MESSAGE:");
    console.error(error.message);

    throw error;
  }
}