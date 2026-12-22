import type { LanguageRegistration } from "shiki";
import grammar from "../syntaxes/shell-session.tmLanguage.json" with { type: "json" };

export default grammar as unknown as LanguageRegistration;
