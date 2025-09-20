<script>
  import { marked } from 'marked';
  import {
    Button,
    Modal,
    ModalHeader
  } from "@sveltestrap/sveltestrap";

  export let testContent = '';
  export let data;

  let bot_users = data?.bot_users ?? [];
  let bot_author;

  for (let i = 0; i < bot_users.length; i++) {
    if (bot_users[i].id == data?.session?.id) {
      bot_author = bot_users[i];
      break;
    }
  }

  let open = false;
  let size = 1;
  let message = '';

  const toggle = () => {
    size = undefined;
    open = !open;
  };

  async function doWork() {
    const res = await fetch('/api/econ', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ command: 'work' })
    });

    const data = await res.json();
    console.log(data);

    
  }
</script>

<div >
  <p>
    Welcome <strong>{data?.session?.user?.name}</strong>.<br />
    You have <strong>{bot_author?.coins}</strong> coins available. <br />
    You have <strong>{bot_author?.energy}</strong> / <strong>{bot_author?.energy_max}</strong> energy <br />
    You have <strong>{bot_author?.mood}</strong> / <strong>{bot_author?.mood_max}</strong> mood <br />
  </p>

  <Button on:click={toggle}>Open Modal</Button>
  <Button color="success" on:click={doWork}>Work</Button>

  

  <Modal isOpen={open} toggle={toggle} size={size}>
    <ModalHeader toggle={toggle}>Hello</ModalHeader>
  </Modal>

  <div class="mt-5">
    <div>{@html marked(testContent)}</div>
  </div>

  <div>
    <h2>Quick Menu</h2>
    <ul>
      <li></li>
      <li>Tea</li>
      <li>Milk</li>
    </ul>
  </div>
</div>
