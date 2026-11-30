import React from 'react'
import { Link } from 'react-router-dom'

const Company = () => {
  const dummy = [
    { id: 1, title: "React Router 시작하기" },
    { id: 2, title: "URL 파라미터 이해하기" },
    { id: 3, title: "NavLink와 활성 스타일" },
  ];
  return (
    <div>
      <h2>
        Company
      </h2>
      <ol>
        {dummy.map((c) => (
          <li key={c.id}>
            <Link to={`/company/${c.id}`}>
              {c.id}-{c.title}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Company