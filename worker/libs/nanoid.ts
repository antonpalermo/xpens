import { customAlphabet } from "nanoid";

const CUSTOM_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default customAlphabet(CUSTOM_ALPHABET, 25);
