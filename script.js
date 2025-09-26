let chave = "4ed348d29d9434fa74adfcd1ee668849";

const clique = () => {
    let cidade = document.querySelector(".input-cidade").value
    !cidade ? alert("inserir o nome da Cidade") : buscarCidade(cidade);
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

const buscarCidade = async (cidade) => {
    let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br" +
        "&units=metric")

        .then(res => res.json());



    console.log(dados);

    colocaNaTela(dados)


}
const colocaNaTela = (dados) => {
    document.querySelector(".Nome-cidade").innerHTML = dados.name;

    document.querySelector(".temp-c").innerHTML = dados.main.temp;

    document.querySelector(".des").innerHTML = dados.weather[0].description;

    document.querySelector(".umi").innerHTML = dados.main.humidity + "%";

    document.querySelector("#icon").src = "https://openweathermap.org/img/wn/" +
        dados.weather[0].icon + ".png";




}
