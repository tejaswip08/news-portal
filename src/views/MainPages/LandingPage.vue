<template>
  <div
    :style="{
      width: width,
      margin: '0 auto',
      transition: 'width 0.6s ease-in-out',
    }"
  >
    <AdminProfile
      :EnableAdminProfileDialog="enableAdminProfileDialog"
      @clicked="EnableAdminProfileDialogEmit"
    />
    <div class="app-font-family flex-type1 app-width">
      <div class="red-font font-size-one font-weight-two">Buletin</div>
      <div class="ml-5">|</div>
      <div class="flex-type1">
        <div
          v-for="(menuItem, index) in menuList"
          :key="index"
          class="ml-2 mr-2"
        >
          <v-menu transition="scale-transition" offset-y location="bottom">
            <template v-slot:activator="{ props }">
              <v-btn
                variant="text"
                flat
                rounded="lg"
                class="text-capitalize font-size-five font-weight-four custom-menu-btn"
                v-bind="props"
                size="small"
                @click="navigateRouteMethod(menuItem)"
              >
                {{ menuItem.MenuName }}
                <div
                  v-if="menuItem.MenuName == $route.name"
                  style="position: absolute; top: 16px; width: 100%"
                >
                  <span style="display: inline-flex; width: 25px; height: 25px">
                    <MinusIcon style="color: red" />
                  </span>
                </div>
                <v-icon v-if="menuItem.MenuName === 'Categories'">
                  {{ categoryMenu ? "mdi-menu-up" : "mdi-menu-down" }}
                </v-icon>
              </v-btn>
            </template>

            <v-card
              v-if="menuItem.MenuName === 'Categories'"
              class="app-font-family card-property mt-3"
              elevation="0"
            >
              <v-card-text>
                <div class="flex-type2">
                  <div
                    v-for="(categoryItem, index) in categoriesList"
                    :key="index"
                  >
                    <v-btn
                      size="small"
                      variant="text"
                      rounded="lg"
                      class="text-capitalize font-size-six font-weight-three"
                    >
                      <v-avatar color="red" size="5" class="mr-1"></v-avatar>
                      {{ categoryItem }}
                    </v-btn>
                    <v-divider class="mb-1 mt-1" />
                  </div>
                </div>
              </v-card-text>
            </v-card>
          </v-menu>
        </div>
      </div>
      <div class="ms-auto">
        <v-btn icon flat size="small" @click="profileVisitMethod()">
          <span style="display: inline-flex; width: 30px; height: 30px">
            <UserCircleIcon style="color: #1976d2" />
          </span>
        </v-btn>
      </div>
    </div>
    <v-main>
      <div class="mt-5 app-width">
        <router-view />
      </div>
    </v-main>
  </div>
</template>

<script>
import JsonRouters from "@/JSON/Routers.json";

import { UserCircleIcon, MinusIcon, SunIcon } from "@heroicons/vue/24/outline";
import AdminProfile from "@/components/Profile/Dialogs/AdminProfile.vue";
export default {
  components: { UserCircleIcon, MinusIcon, SunIcon, AdminProfile },
  data: () => ({
    width: "100%",
    menuList: [],
    categoriesList: [
      "Cinema",
      "Crime",
      "District",
      "National",
      "Politics",
      "Special Articles",
      "State",
      "World",
    ],
    categoryMenu: false,
    enableAdminProfileDialog: false,
  }),
  mounted() {
    this.adjustWidthBasedOnZoom();
    window.addEventListener("resize", this.adjustWidthBasedOnZoom);
    this.menuList = JsonRouters;
    console.log("ROUTE", this.$route);
  },

  beforeUnmount() {
    window.removeEventListener("resize", this.adjustWidthBasedOnZoom);
  },

  methods: {
    getZoomLevel() {
      const zoomChrome = Math.round(window.devicePixelRatio * 100);
      const zoomFirefox = Math.round((screen.width / window.innerWidth) * 100);
      return Math.min(zoomChrome, zoomFirefox);
    },
    adjustWidthBasedOnZoom() {
      const zoom = this.getZoomLevel();
      this.width = zoom >= 100 ? "100%" : `${zoom}%`;
    },
    navigateRouteMethod(menuItem) {
      if (menuItem.MenuName !== "Categories") {
        this.$router.push(menuItem.MenuRoute);
      }
    },

    profileVisitMethod() {
      this.enableAdminProfileDialog = true;
    },

    EnableAdminProfileDialogEmit(Toggle) {
      this.enableAdminProfileDialog = false;
    },
  },
};
</script>
