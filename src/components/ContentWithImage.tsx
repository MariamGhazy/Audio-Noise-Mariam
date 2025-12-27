import React from 'react'
import ContentComponent from './ContentComponent';
interface ContentWithImageProps {
  title: string;
  children: React.ReactNode;
  imageSrc?: string;
}

export default function ContentWithImage({ title, children, imageSrc }: ContentWithImageProps) {
  return (
    <div className="text-image-card">
                        <ContentComponent
                            title={title}
                            list={children}
                            hasImage={!!imageSrc}
                        />
                    {imageSrc && (
                        <img
                            src={imageSrc}
                            alt={title}
                            style={{ width: "40%", borderRadius: "12px" }}
                        />
                    )}
    </div>
  )
}

                        

