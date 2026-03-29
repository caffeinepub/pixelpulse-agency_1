import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SubmissionInput {
    name: string;
    email: string;
    message: string;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface backendInterface {
    addSubscriber(email: string): Promise<boolean>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllSubscribers(): Promise<Array<string>>;
    submitContactForm(input: SubmissionInput): Promise<bigint>;
}
