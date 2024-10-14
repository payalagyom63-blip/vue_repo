import { defineStore } from "pinia";

interface IAlertData {
  message?: string;
  timeOut?: number;
  color?: "error" | "success";
  multiline?: boolean;
}

export const useCommonStore = defineStore("common", {
  /** */
  state: () => ({
    loading: false,
    showAlert: false,
    alertMessage: null as string | null,
    alertTimeout: 5000 as number,
    alertColor: "error" as "error" | "success",
    alertMultiLine: false,
    //check
    stateCheck: "I am working" as string,
  }),
  /** */
  getters: {
    isLoading: (state) => !!state.loading,
  },
  /** */
  actions: {
    /** */
    setAlertData(data: IAlertData) {
      if (data.message) {
        this.showAlert = true;
        this.alertMessage = data.message;
        this.alertColor = data.color;
        this.alertTimeout = data.timeOut;
        this.alertMultiLine = data.multiline;
      }
    },

    startLoadingForDuration(
      milliseconds: number = 10000,
      reload: boolean = false,
    ): Promise<boolean> {
      this.loading = true;
      return new Promise((resolve) => {
        setTimeout(() => {
          this.loading = false;
          if (reload) {
            window.location.reload();
          }
          resolve(true);
        }, milliseconds);
      });
    },
  },

  // persist: true,
});
