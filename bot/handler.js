async function handleIncoming(payload) {
  const text = payload.message.text.trim().toUpperCase();

  if (text === 'HELP' || text === 'START') {
    return {
      messages: [
        { text: 'Choose an option:' },
        {
          interactive: {
            buttons: [
              { id: 'FIRE', text: 'FIRE' },
              { id: 'POLICE', text: 'POLICE' },
              { id: 'DOCTOR', text: 'DOCTOR' }
            ]
          }
        }
      ]
    };
  }

  if (['FIRE', 'POLICE', 'DOCTOR'].includes(text)) {
    return {
      messages: [
        { text: `You selected ${text}` }
      ]
    };
  }

  if (text === 'STOP') {
    return {
      messages: [
        { text: 'You have been unsubscribed.' }
      ]
    };
  }

  // Echo back for any other text
  return {
    messages: [
      { text: `Echo: ${payload.message.text}` }
    ]
  };
}

// Export the function
module.exports = { handleIncoming };
