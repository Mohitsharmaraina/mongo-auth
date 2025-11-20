import React from "react";

export default function ProfileWithId({ params }: any) {
  return (
    <div>
      <h1>
        User profile with id <span>{params.id}</span>
      </h1>
    </div>
  );
}
