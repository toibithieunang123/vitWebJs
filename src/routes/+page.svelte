<script>
  import { signIn, signOut } from '@auth/sveltekit/client';
  import { page } from '$app/stores';
  import { Button, Container, Row, Col } from '@sveltestrap/sveltestrap';

  console.log($page.data.session?.id)
</script>

<Container class="my-5">
  <Row class="justify-content-center">
    <Col md="8" lg="6">
      <h1 class="display-4 text-center mb-4">A Multipurpose, Experimental Discord Bot</h1>
      <p class="lead text-center text-muted mb-4">
        Lorem Ipsum - A bot with various features to enhance your Discord server experience. Sign in to customize your bot settings.
      </p>

      {#if $page.data.session?.user}
        <div class="d-flex flex-column align-items-center">
          <p class="fs-4">Signed in as <span class="text-primary">{$page.data.session.user.name} ()</span></p>
          <Button color="danger" size="lg" class="mb-3" on:click={signOut}>Sign out</Button>
          <Button color="primary" size="lg" href="/dashboard">Go to Dashboard</Button>
        </div>
      {:else}
        <div class="d-flex flex-column align-items-center">
          <p class="fs-4">Not signed in.</p>
          <Button color="primary" size="lg" on:click={() => signIn('discord')}>Sign in with Discord</Button>
        </div>
      {/if}

      <footer class="text-center mt-5">
        <p class="text-muted">&copy; 2025 My Discord Bot. All rights reserved.</p>
      </footer>
    </Col>
  </Row>
</Container>
