

import { useState } from "react";
import mediaData from "../data/mediadata";
import "./Gallery.css";

const Gallery = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {/* GALLERY */}
      <div className="gallery">
        {mediaData.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>

            {item.type === "image" ? (
              <img
                src={item.src}
                alt={item.title}
                onClick={() => setSelected(item)}
              />
            ) : (
              <video
                src={item.src}
                controls
                onClick={() => setSelected(item)}
              />
            )}

            <a href={item.src} download>
              <button className="download-btn">⬇ Download</button>
            </a>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <span className="close">&times;</span>

          {selected.type === "image" ? (
            <img
              src={selected.src}
              alt={selected.title}
              className="modal-media"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <video
              src={selected.src}
              controls
              autoPlay
              className="modal-media"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </>
  );
};

export default Gallery;
