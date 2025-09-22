import React from "react";

function Stars({value}) {
  const full = Math.floor(value);
  const stars = Array.from({length:5}, (_,i)=> i < full ? "★" : "☆").join("");
  return <span className="text-yellow-400">{stars}</span>;
}

export default function ProductCard({product, selectedColor}) {
  const bgStyle = selectedColor ? { backgroundColor: selectedColor } : { backgroundColor: "#f8fafc" };

  return (
    <div className="bg-white rounded-md p-4 card-shadow">
      <div className="relative">
        {product.isHot && <div className="hot-badge absolute -top-3 left-4">HOT</div>}
        <div className="h-44 flex items-center justify-center rounded-md overflow-hidden" style={bgStyle}>
          <img src={product.image} alt={product.name} className="max-h-full object-contain" />
        </div>
      </div>

      <div className="mt-4">
        <h4 className="font-semibold text-sm text-slate-800">{product.name}</h4>

        <div className="flex items-center gap-2 mt-2">
          <div className="text-brandBlue font-bold">${(product.discountPrice ?? product.price).toFixed(2)}</div>
          {product.discountPercent && <div className="text-gray-400 text-sm line-through">${product.price.toFixed(2)}</div>}
          {product.discountPercent && <div className="text-sm text-rose-500">{product.discountPercent}% Off</div>}
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Stars value={product.rating} />
            <div className="text-xs text-gray-500">({product.ratingCount ?? 0})</div>
          </div>
          <div className="flex items-center gap-2">
            {product.colors.slice(0,4).map((c,i)=> (
              <span key={i} className="color-dot" style={{backgroundColor:c}}></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
