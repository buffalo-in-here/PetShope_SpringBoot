import ClientShell from '../../../layout/ClientShell/ClientShell'
import './Faq.css'

const faqs = [
  ['PetShop có hỗ trợ bảo hành sức khỏe không?', 'Có. Mỗi bé đều có hồ sơ tiêm phòng và chính sách hỗ trợ sau bàn giao.'],
  ['Có thể đặt cọc trước không?', 'Có. Khách hàng có thể đặt cọc để giữ bé và hẹn ngày nhận phù hợp.'],
  ['Shop có giao hàng tận nhà không?', 'Có hỗ trợ giao tận nhà trong nội thành và tư vấn phương án vận chuyển an toàn.'],
  ['Sau khi mua có được tư vấn chăm sóc không?', 'Có. PetShop luôn đồng hành trong giai đoạn thú cưng thích nghi với nhà mới.'],
]

function Faq() {
  return (
    <ClientShell>
      <section className="faq-page">
        <div className="faq-title">
          <span>Câu hỏi thường gặp</span>
          <h1>Những điều khách hàng hay hỏi trước khi đón thú cưng</h1>
        </div>

        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <article key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>
    </ClientShell>
  )
}

export default Faq
