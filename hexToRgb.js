function hexToRgb(hex) {
    console.log("hexToRgb called with:", hex);
    if (!hex) throw new Error("Invalid hex color");
  
    // siivotaan whitespace ja poistetaan #
    hex = hex.trim().replace("#", "");
  
    // lyhyt muoto #f0a -> #ff00aa
    if (hex.length === 3) {
      hex = hex.split("").map(c => c + c).join("");
    }
  
    // pitää olla tasan 6 merkkiä ja heksamerkkejä
    if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
      throw new Error("Invalid hex color");
    }
  
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
  
    return { r, g, b };
  }
  
  module.exports = hexToRgb;  
  