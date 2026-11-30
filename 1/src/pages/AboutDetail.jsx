import { Link, useParams } from 'react-router-dom'

function AboutDetail() {
  const { id } = useParams()
  const num = Number(id)

  if (num !== 1 && num !== 2 && num !== 3) {
    return (
      <div>
        <h2>없는 소개입니다.</h2>
        <Link to="/about">소개로 돌아가기</Link>
      </div>
    )
  }

  return (
    <div>
      <h2>{id}번의 페이지</h2>
      <Link to="/about">소개로 돌아가기</Link>
    </div>
  )
}

export default AboutDetail
