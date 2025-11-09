import React from 'react'

export default function NameList(props) {
  return (
    <div>NameList
        <ul>
            {/* to display all names in unordered list form */}
            {props.arr.map((nm,index)=><li key={index}>{nm}</li>)}
        </ul>
    </div>
  )
}
