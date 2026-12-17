# Variáveis do CMS: rótulos (pt / en / es)

O CMS não esconde campo por valor de outro campo (suposição a confirmar com o Paulo): as chaves só-neo levam o sufixo no rótulo. `template-variables.json` não traz rótulos nem padrão de `color_primary` (vazio = padrão do estilo).

| Chave | pt | en | es |
|---|---|---|---|
| `style` | Estilo (Neomorfismo / Impacto (brutalista)) | Style (Neumorphism / Impact (brutalist)) | Estilo (Neumorfismo / Impacto (brutalista)) |
| `color_primary` | Cor de destaque. Ajuda: no estilo Impacto é a cor da placa de fundo | Accent color. In the Impact style it is the color of the background plate | Color de acento. En el estilo Impacto es el color de la placa de fondo |
| `background_image`, `background_image_portrait` | Imagem de fundo (no Impacto substitui a placa; no Neomorfismo aparece atrás do cartão) | Background image (in Impact it replaces the plate; in Neumorphism it shows behind the card) | Imagen de fondo (en Impacto sustituye la placa; en Neumorfismo aparece detrás de la tarjeta) |
| `theme` | Tema (estilo Neomorfismo) | Theme (Neumorphism style) | Tema (estilo Neumorfismo) |
| `background_color` | Cor da base (estilo Neomorfismo) | Base color (Neumorphism style) | Color de la base (estilo Neumorfismo) |
| `relief_strength` | Intensidade do relevo (estilo Neomorfismo) | Relief strength (Neumorphism style) | Intensidad del relieve (estilo Neumorfismo) |
| `logo`, `logo_url`, `color_logo_background` | Logo, Link do logo, Cor de fundo do logo (sem logo enviado, nada é desenhado) | Logo, Logo link, Logo background color (no logo sent, nothing is drawn) | Logo, Enlace del logo, Color de fondo del logo |
| `show_user`, `show_qr_code`, `show_date`, `show_metrics`, `show_network_icon`, `media_fit`, `animation_enabled` | iguais às specs | same as the specs | igual a las specs |
