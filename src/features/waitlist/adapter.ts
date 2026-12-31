export type WaitlistResult = { status: 'not-configured' } | { status: 'accepted' };

export interface WaitlistAdapter {
  submit(email: string): Promise<WaitlistResult>;
}

/** Local prototype adapter. It validates through the form but saves and sends nothing. */
export const prototypeWaitlistAdapter: WaitlistAdapter = {
  async submit(email) {
    void email;
    return { status: 'not-configured' };
  },
};
