export type SkinTypeAnswer = "ড্রাই" | "অয়েলি" | "নরমাল" | "";
export type NightCreamAnswer = "হ্যাঁ" | "না" | "";

export interface UploadedSkinFile {
  name: string;
  sizeLabel: string;
}

export interface AppointmentFormState {
  name: string;
  mobile: string;
  age: string;
  skinType: SkinTypeAnswer;
  nightCreamUsed: NightCreamAnswer;
  currentProducts: string;
  files: UploadedSkinFile[];
}

export const INITIAL_APPOINTMENT_FORM: AppointmentFormState = {
  name: "",
  mobile: "",
  age: "",
  skinType: "",
  nightCreamUsed: "",
  currentProducts: "",
  files: [],
};

export const SKIN_TYPE_CHOICES: ("ড্রাই" | "অয়েলি" | "নরমাল")[] = [
  "ড্রাই",
  "অয়েলি",
  "নরমাল",
];

export const NIGHT_CREAM_CHOICES: ("হ্যাঁ" | "না")[] = ["হ্যাঁ", "না"];

export const POLICY_MERCHANT_NUMBER = "01723-914141";
