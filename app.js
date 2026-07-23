let articlesData = [];

const searchInput = document.getElementById('searchInput');
const cardContainer = document.getElementById('cardContainer');
const resultCount = document.getElementById('resultCount');

// JSON 데이터 로드
async function loadData() {
  try {
    const response = await fetch('조항데이터.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    articlesData = await response.json();
    renderCards(articlesData);
  } catch (error) {
    console.error('데이터를 불러오는 데 실패했습니다:', error);
    cardContainer.innerHTML = '<div class="no-result">데이터를 불러올 수 없습니다.</div>';
    resultCount.textContent = '결과 0건';
  }
}

// 카드 렌더링 함수
function renderCards(data) {
  cardContainer.innerHTML = '';
  resultCount.textContent = `결과 ${data.length}건`;

  if (data.length === 0) {
    cardContainer.innerHTML = '<div class="no-result">검색 결과가 없습니다.</div>';
    return;
  }

  data.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <div class="card-header">
        <span class="article-num">${item.조}</span>
        <span class="article-title">(${item.제목})</span>
      </div>
      <div class="article-body">${item.본문}</div>
    `;

    cardContainer.appendChild(card);
  });
}

// 검색 필터링 이벤트
searchInput.addEventListener('input', (e) => {
  const keyword = e.target.value.trim().toLowerCase();

  if (!keyword) {
    renderCards(articlesData);
    return;
  }

  // 본문에 키워드가 포함된 조항만 필터링
  const filteredData = articlesData.filter(item => 
    item.본문.toLowerCase().includes(keyword)
  );

  renderCards(filteredData);
});

// 페이지 초기화
document.addEventListener('DOMContentLoaded', loadData);