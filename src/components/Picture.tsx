import {useRef, useState} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {GuideIndex} from '../library';
import Icon from './Icon';

export default function Picture({
  file,
  caption,
  width = 780,
}: {
  file: string;
  caption: string;
  width?: number;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const src = '/img/walkthrough/' + file;
  const {pictures} = usePluginData('guide-index') as GuideIndex;
  const close = () => modal.current?.close();
  return (
    <figure className="example">
      <button
        type="button"
        className="preview"
        style={{maxWidth: `min(100%, ${width}px)`}}
        onClick={() => modal.current?.showModal()}
        aria-label={'Enlarge image. ' + caption}
      >
        <img src={src} alt={caption} {...pictures[file]} loading="lazy" decoding="async" />
        <span>
          <Icon name="zoom" size={17} />
        </span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog
        ref={modal}
        aria-label={caption}
        className="lightbox"
        onClose={() => setZoom(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="photoTools">
          <button type="button" onClick={() => setZoom(!zoom)}>
            {zoom ? 'Fit to screen' : 'Actual size'}
          </button>
          <button type="button" aria-label="Close image" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className={'enlarged' + (zoom ? ' expanded' : '')}>
          <img loading="lazy" src={src} alt={caption} onClick={() => setZoom(!zoom)} />
        </div>
      </dialog>
    </figure>
  );
}
