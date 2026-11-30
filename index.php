
<?php

session_start();

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nome = trim($_POST["nome"] ?? "");
    $tempo = (int) ($_POST["tempo"] ?? 0);

    if ($nome !== "" && in_array($tempo, [30, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 900, 1200])) {

        session_regenerate_id(true);

        $_SESSION["nome"] = $nome;

        $_SESSION["inicio"] = time();

        $_SESSION["tempo_maximo"] = $tempo;

        $_SESSION["prazo"] = time() + $tempo;

        $_SESSION["tentativas"] = 0;

        $_SESSION["sala1_etapa"] = 1;

        $_SESSION["sala2_concluida"] = false;

        header("Location: sala1.php");
        exit;

    }

}

require "includes/cabecalho.php";

?>

<main>

    <h2>O caso do Pato de Ouro</h2>

    <p>
        Em uma sexta-feira chuvosa, às 22h44, um grito
        foi ouvido no quarto principal da mansão.
    </p>

    <p>
        O lendário Pato de Ouro desapareceu. Cinco pessoas
        estavam na mansão e todas tinham acesso ao quarto.
    </p>

    <p>
        As câmeras de segurança pararam de funcionar durante
        uma queda de energia causada pela tempestade.
    </p>

    <p>
        Sua missão é achar quem está com o
        <span style="color: yellow; font-size: 40px">PATO DOURADO</span>
    </p>

    <h3>Configuração da investigação</h3>

    <form method="POST">

        <label for="nome">Nome do investigador:</label>

        <input
            type="text"
            id="nome"
            name="nome"
            maxlength="40"
            required
        >

        <label for="tempo">Tempo máximo da investigação:</label>

        <select id="tempo" name="tempo" required>

            <option value="30">30 segundos</option>
            <option value="60">1 minuto</option>
            <option value="120">2 minutos</option>
            <option value="180">3 minutos</option>
            <option value="240">4 minutos</option>
            <option value="300" selected>5 minutos</option>
            <option value="360">6 minutos</option>
            <option value="420">7 minutos</option>
            <option value="480">8 minutos</option>
            <option value="540">9 minutos</option>
            <option value="600">10 minutos</option>
            <option value="900">15 minutos</option>
            <option value="1200">20 minutos</option>

        </select>

        <button type="submit">
            INICIAR INVESTIGAÇÃO
        </button>

    </form>

</main>

<?php require "includes/rodape.php"; ?>
