import iohook from 'iohook';

export function startInputListener() {
  iohook.on('mousemove', event => {
    console.log('Mouse Move:', event);
  });

  iohook.on('keydown', event => {
    console.log('Key Down:', event);
  });

  iohook.start();
  console.log('iohook listener started.');
}

export function stopInputListener() {
  iohook.stop();
  console.log('iohook listener stopped.');
}
