const message = async params => `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Código de ativação de conta</title>

  <style>
    .container {
      display: flex;
      justify-content: center; /* centraliza horizontalmente */
      background-color: #1478DC;
      padding: 60px 0; /* removido o padding horizontal */
    }

    .content {
      max-width: 700px; /* largura máxima igual à largura da imagem */
      background-color: #fff;
      border-radius: 50px; /* border-radius único para simplificar */
      padding: 5vw; /* tamanho do padding responsivo */
    }

    .content strong {
      color: #333;
      font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
      font-size: 4vw; /* tamanho da fonte responsivo */
    }

    .content p {
      color: #333;
      font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
      text-align: center;
      font-size: 2.5vw; /* tamanho da fonte responsivo */
    }

    .content img {
      width: 100%; /* torna a imagem responsiva */
      height: auto; /* mantém a proporção da imagem */
      display: block; /* resolve um possível espaço extra abaixo da imagem */
      border-radius: 50px; /* border-radius igual ao da .content */
    }

  </style>
</head>

<body class="container">
  <div class="content">
    <p>
      <strong>Código de ativação de conta!</strong>
      <br />
    <p>
      <img alt="" height="683"
        src="https://storage.googleapis.com/module-game/a5b368b08c51eb5cfc250691b66d8272173c790e0d456ef6200d80be62999b12-volunteers.png"
        width="700" />
    </p>
    <br />
    <p>
      Bem vindo <strong>${params.name}</strong>, seu código de ativação de conta é:
      <strong>${params.activeCode}</strong>
    </p>
    </p>
    <br />

  </div>
</body>

</html>
`

export default message
