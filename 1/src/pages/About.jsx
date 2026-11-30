import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
      <h2>About 페이지</h2>
    <ul>
    <li><Link to  = '/about/1'>1번 소개 보기</Link></li>
    <li><Link to ='/about/2'>2번 소개 보기</Link></li>
    <li><Link to = '/about/3'>3번 소개 보기</Link></li>
  </ul>
  </div>
  )
}

export default About
