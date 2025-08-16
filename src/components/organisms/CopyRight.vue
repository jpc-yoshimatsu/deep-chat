<template>
  <div class="copyright text-center py-2">
    <small>
      &copy; {{ new Date().getFullYear() }} Your Service Name
    </small>
  </div>
</template>

<style scoped lang="scss">
#root .copyright {
  color: tc(grey-700);
  letter-spacing: ls(100);
  @include link {
    color: tc(grey-700);
  }
  @include hover {
    color: tc(grey-500);
  }
}
</style>
