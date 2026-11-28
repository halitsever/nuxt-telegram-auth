import { describe, expectTypeOf, it } from "vitest";
import type { TelegramProvider, TelegramSession, TelegramSessionResponse, TelegramUser } from "../../src/module";
import type TelegramLoginWidget from "../../src/runtime/components/TelegramLoginWidget.vue";

describe("module entry types", () => {
  it("exports the session types", () => {
    expectTypeOf<TelegramUser["id"]>().toEqualTypeOf<number>();
    expectTypeOf<TelegramSession["user"]>().toEqualTypeOf<TelegramUser>();
    expectTypeOf<Extract<TelegramSessionResponse, { loggedIn: true }>["user"]>().toEqualTypeOf<TelegramUser>();
  });

  it("lists only the providers that create sessions", () => {
    expectTypeOf<TelegramProvider>().toEqualTypeOf<"oidc" | "sdk" | "legacy">();
  });

  it("types requestAccess without the removed read value", () => {
    expectTypeOf<InstanceType<typeof TelegramLoginWidget>["$props"]["requestAccess"]>().toEqualTypeOf<"write" | undefined>();
  });
});
