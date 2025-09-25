<template>
  <div>
    <v-dialog
      :model-value="EnableAdminProfileDialog"
      max-width="500"
      persistent
    >
      <v-card class="card-property pa-5 app-font-family" elevation="0">
        <v-card-text>
          <div v-if="!loginSuccessfull" class="text-center">
            <div class="font-size-one font-weight-four mb-3">
              Welcome to
              <span class="red-font font-weight-two">Buletin</span>
            </div>
            <div class="font-size-four mb-7">
              <span
                style="
                  display: inline-flex;
                  width: 20px;
                  height: 20px;
                  position: relative;
                  top: 5px;
                "
              >
                <ExclamationTriangleIcon style="color: red" />
              </span>
              This area is restricted to authorized personnel only. Please enter
              your credentials to manage news articles, categories, and website
              content.
            </div>
            <div>
              <v-window v-model="window">
                <v-window-item :value="1">
                  <div>
                    <div
                      class="font-size-five font-weight-three text-left ml-2 grey-font"
                    >
                      Email
                    </div>
                    <v-form ref="emailForm">
                      <v-text-field
                        v-model="email"
                        :rules="[
                          (v) => !!v || 'Email is required',
                          (v) => /.+@.+\..+/.test(v) || 'Email must be valid',
                        ]"
                        density="compact"
                        variant="outlined"
                        rounded
                      ></v-text-field>
                    </v-form>
                  </div>
                </v-window-item>
                <v-window-item :value="2">
                  <div
                    class="font-size-five font-weight-three text-left ml-2 grey-font"
                  >
                    Please enter the otp
                  </div>
                  <v-otp-input length="7" model-value="3214214"></v-otp-input>
                </v-window-item>
              </v-window>
            </div>
          </div>
        </v-card-text>
        <v-card-actions>
          <v-btn
            class="text-capitalize card-property font-size-five font-weight-four"
            @click="EnableAdminProfileDialogEmit(1)"
            >Cancel</v-btn
          >
          <v-btn
            variant="flat"
            class="text-capitalize card-property font-size-five font-weight-four"
            color="red"
            @click="getOTPMethod()"
            >Get OTP</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { ExclamationTriangleIcon } from "@heroicons/vue/24/solid";
export default {
  components: { ExclamationTriangleIcon },
  props: {
    EnableAdminProfileDialog: Boolean,
  },

  data: () => ({
    window: 1,
    email: "",
    loginSuccessfull: false,
  }),

  methods: {
    async getOTPMethod() {
      const isValid = await this.$refs.emailForm.validate();
      if (isValid.valid) {
        this.window = 2;
        //
      }
    },
    EnableAdminProfileDialogEmit(Toggle) {
      this.$emit("clicked", Toggle);
    },
  },
};
</script>
