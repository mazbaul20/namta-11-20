<?php
    $namotas = [];

    for ($i = 11; $i <= 20; $i++) {
    for ($j = 1; $j <= 10; $j++) {
        $namotas[$i][] = "$i × $j = " . ($i * $j);
    }
    }
?>
<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <title>১১–২০ এর নামতা</title>

    <link rel="stylesheet" href="style.css">

    <!-- jsPDF -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
</head>
<body>

<h2>১১–২০ এর নামতা</h2>
<div class="namota-wrapper" id="namota"></div>
<button class="download-btn" onclick="downloadPDF()">Download PDF</button>

<script>
    const namotas = <?php echo json_encode($namotas, JSON_UNESCAPED_UNICODE); ?>;
</script>

<script src="font.js"></script>
<script src="namota.js"></script>

</body>
</html>
