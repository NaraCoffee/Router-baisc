import { Link, useParams } from 'react-router-dom'

function CompanyDetail() {
  const { id } = useParams()

  return (
    <div>
      <h2>{id}번 회사 페이지</h2>
      <Link to="/company">회사 목록으로 돌아가기</Link>
    </div>
  )
}

export default CompanyDetail
