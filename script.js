var device = "null"

var darkmode = false

const webname = "Imeanbusiness"

const ua = navigator.userAgent

const Constants = {

    REFERENCESIZE: 1920 * 1080,

}

function resizeWindow() {
    let windowHeight = window.innerHeight;
    let windowWidth = window.innerWidth;

    let ZoomLevel = 1;
    ZoomLevel = Math.sqrt((windowHeight * windowWidth) / Constants.REFERENCESIZE);

    document.body.style.zoom = ZoomLevel;
    try {

      document.getElementById("featuredBanner").style.height = ("100" / ZoomLevel) + "vh";
      document.getElementById("tryItBanner").style.height = "calc(" + ("100" / ZoomLevel) + "vh - 75px)";
      document.getElementById("dummySpacer").style.height = ("100" / ZoomLevel) + "vh";

    } catch{

    }
}

if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
  device = "phone"
} else if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
  device = "tablet"
} else {
  device = "dektop"

}
/*if (device == "phone") {
  document.getElementById("main").style.paddingLeft = "3px";
  document.getElementById("main").style.paddingRight = "3px";
  let headings = document.getElementsByTagName("h1");
  for (let heading of headings) {
      heading.style.fontSize = "50px";
  }
  let headings1 = document.getElementsByTagName("h2");
  for (let heading of headings1) {
      heading.style.fontSize = "30px";
  }
  let headings2 = document.getElementsByTagName("p");
  for (let heading of headings2) {
      heading.style.fontSize = "312x";
  }
  let headings3 = document.getElementsByTagName("a");
  for (let heading of headings3) {
      heading.style.fontSize = "12px";
  }
}*/

resizeWindow();

setInterval(resizeWindow, 16);

document.getElementById("logo").addEventListener("click", () => {

  window.location.href = "index.html";

});

document.getElementById("featuredButton").addEventListener("click", () => {

  window.location.href = "shanTechPro.html";

});

document.getElementById("productsButton").addEventListener("click", () => {

  window.location.href = "products.html";

});


document.getElementById("gamesButton").addEventListener("click", () => {

  window.location.href = "games.html";

});

document.getElementById("toolsButton").addEventListener("click", () => {

  window.location.href = "tools.html";

});

document.getElementById("aboutButton").addEventListener("click", () => {

  window.location.href = "about.html";

});


try {

  document.getElementById("product1").addEventListener("click", () => {

    window.location.href = "shanTechPro.html";

  });

} catch {


}

try {

  document.getElementById("product2").addEventListener("click", () => {

    window.location.href = "ScrOS.html";

  });

} catch {


}

try {

  document.getElementById("product3").addEventListener("click", () => {

    window.location.href = "shansLastStand.html";

  });

} catch {


}
