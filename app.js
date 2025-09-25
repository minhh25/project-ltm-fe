// Auth


const accounts = localStorage.getItem('accounts') ? JSON.parse(localStorage.getItem('accounts')) : [];


const formLogin = document.getElementById('form-login');
const formSignUp = document.getElementById('form-signup');

const btnLogin = document.getElementById('btn-login');
const btnSignUp = document.getElementById('btn-signup');

const linkToSignUp = document.getElementById('to-signup');
const linkToLogin = document.getElementById('to-login');

const btnOpenLogin = document.querySelector('.loginButton');
const btnOpenSignUp = document.querySelector('.signupButton');

function showSignUp(){
    formLogin.classList.add('hidden');
    formSignUp.classList.remove('hidden');
}

function showLogin(){
    formSignUp.classList.add('hidden');
    formLogin.classList.remove('hidden');
}

if(linkToSignUp) linkToSignUp.addEventListener('click', showSignUp);

if(linkToLogin) linkToLogin.addEventListener('click', showLogin);

const userLogin = document.getElementById('login-username');
const passLogin = document.getElementById('login-password');

// Xu ly login
if(formLogin){
    formLogin.addEventListener('submit',function(e){
        e.preventDefault();
        const user_login = userLogin.value;
        const pass_login = passLogin.value;
        const checkLogin = accounts.some(acc => acc.username === user_login && acc.password === pass_login);
        if(checkLogin){
            const user_name = accounts.find(acc => acc.username === user_login).name;
            localStorage.setItem('cur_user_name',user_name);
            localStorage.setItem('cur_username',user_login);
            alert('Đăng nhập thành công');
            if(user_login === 'admin') window.location.replace('dashboard.html');
            else window.location.replace('homepage-login.html');
            
        } else{
            alert('Tài khoản hoặc mật khẩu không đúng');
        }
    });
}
//Xu ly hien thi ten user o header sau khi login
document.addEventListener('DOMContentLoaded',function(){
    const curUser = localStorage.getItem('cur_user_name');

    // Lấy các div 
    const loginDiv = document.querySelector('.login');
    const userDiv = document.querySelector('.user');
    const curUserElement = userDiv ? userDiv.querySelector('p') : null;

    if (curUser) {
        // Hiển thị user
        if (userDiv && curUserElement) {
            userDiv.classList.remove('hidden');
            curUserElement.textContent = curUser;
        }
        if (loginDiv) loginDiv.classList.add('hidden');
    } else {
        if (loginDiv) loginDiv.classList.remove('hidden');
        if (userDiv) userDiv.classList.add('hidden');
    }
    
});

//xu ly dang xuat
const btnLogout = document.querySelector('.btn-logout');

document.addEventListener('DOMContentLoaded',function(){
    if(btnLogout){
        const userDiv = document.querySelector('.user');
        btnLogout.addEventListener('click',function(){
            localStorage.removeItem('cur_user_name');
            localStorage.removeItem('cur_username');
            userDiv.classList.add('hidden');
            const loginDiv = document.querySelector('.login');
            if (loginDiv) loginDiv.classList.remove('hidden');
            window.location.replace('homepage.html');
        })
    }
});

//Xu ly sign up
const nameSignUp = document.getElementById('signup-name');
const emailSignUp = document.getElementById('signup-email');
const userSignUp  = document.getElementById('signup-username');
const passwordSignUp = document.getElementById('signup-password');

if(formSignUp){
    formSignUp.addEventListener('submit',function(e){
        e.preventDefault();
        const name = nameSignUp.value;
        const email = emailSignUp.value;
        const user = userSignUp.value;
        const pass = passwordSignUp.value;

        const userInfo = {
            name,
            email,
            username: user,
            password: pass
        }


    
        if (!name || !email || !user || !pass) {
            return;
        }
    
        if(accounts.some(acc => acc.username === user)){ alert('Tên tài khoản đã tồn tại vui lòng chọn tên tài khoản khác');return;}
        if(accounts.some(acc => acc.email === email)) {alert('Email đã được sử dụng vui lòng chọn email khác');return;};
    
        accounts.push(userInfo);

        // console.log(accounts)

        localStorage.setItem('accounts',JSON.stringify(accounts));
    
        alert('Bạn đã đăng ký thành công!');
        showLogin();
    });
}

document.addEventListener('DOMContentLoaded',() => {
    const curUser = localStorage.getItem('cur_user_name');
    const curUsername = localStorage.getItem('cur_username');
    const path = window.location.pathname;

    if((!curUser || !curUsername) && (path.includes('ticket.html') || path.includes('history.html'))){
        alert('Vui lòng đăng nhập để truy cập trang này');
        window.location.replace('auth.html');
    }
});


//TICKET

const PRICE_PER_SEAT = 80000;


const films = [
    { title: 'Avengers: Endgame',                           poster: './images/poster1.jpg', trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c' },
    { title: 'Avengers: Infinity War',                      poster: './images/poster2.jpg', trailer: 'https://www.youtube.com/watch?v=6ZfuNTqbHE8' },
    { title: 'Spider‑Man: No Way Home',                     poster: './images/poster3.jpg', trailer: 'https://www.youtube.com/watch?v=JfVOs4VSpmA' },
    { title: 'Guardians of the Galaxy Vol. 3',              poster: './images/poster7.jpg', trailer: 'https://www.youtube.com/watch?v=u3V5KDHRQvk' },
    { title: 'Dune: Part Two',                              poster: './images/poster8.jpg', trailer: 'https://www.youtube.com/watch?v=Way9Dexny3w' },
    { title: 'Oppenheimer',                                 poster: './images/poster9.jpg', trailer: 'https://www.youtube.com/watch?v=bK6ldnjE3Y0' },
    { title: 'Barbie',                                      poster: './images/poster1.jpg', trailer: 'https://www.youtube.com/watch?v=pBk4NYhWNMM' },
    { title: 'John Wick: Chapter 4',                        poster: './images/poster11.jpg', trailer: 'https://www.youtube.com/watch?v=qEVUtrk8_B4' },
    { title: 'Mission: Impossible – Dead Reckoning Part One', poster: './images/poster12.jpg', trailer: 'https://www.youtube.com/watch?v=avz06PDqDbM' },
    { title: 'Top Gun: Maverick',                           poster: './images/poster13.jpg', trailer: 'https://www.youtube.com/watch?v=giXco2jaZ_4' },
    { title: 'The Batman',                                  poster: './images/poster14.jpg', trailer: 'https://www.youtube.com/watch?v=mqqft2x_Aa4' },
    { title: 'Joker',                                       poster: './images/poster15.jpg', trailer: 'https://www.youtube.com/watch?v=zAGVQLHvwOY' },
    { title: 'Inside Out 2',                                poster: './images/poster5.jpg', trailer: 'https://www.youtube.com/watch?v=LEjhY15eCx0' },
    { title: 'Elemental',                                   poster: './images/poster16.jpg', trailer: 'https://www.youtube.com/watch?v=hXzcyx9V0xw' },
    { title: 'Frozen II',                                   poster: './images/poster3.jpg', trailer: 'https://www.youtube.com/watch?v=ZVbl7zGvL5E' },
    { title: 'Interstellar',                                poster: './images/poster4.jpg', trailer: 'https://www.youtube.com/watch?v=zSWdZVtXT7E' },
    { title: 'Inception',                                   poster: './images/poster5.jpg', trailer: 'https://www.youtube.com/watch?v=8hP9D6kZseM' },
    { title: 'The Dark Knight',                             poster: './images/poster6.jpg', trailer: 'https://www.youtube.com/watch?v=EXeTwQWrcwY' },
    { title: 'Titanic',                                     poster: './images/poster1.jpg', trailer: 'https://www.youtube.com/watch?v=kVrqfYjkTdQ' },
    { title: 'Avatar',                                      poster: './images/poster2.jpg', trailer: 'https://www.youtube.com/watch?v=5PSNL1qE6VY' },
    { title: 'Avatar: The Way of Water',                    poster: './images/poster3.jpg', trailer: 'https://www.youtube.com/watch?v=d9MyW72ELq0' },
    { title: 'The Lion King (2019)',                        poster: './images/poster4.jpg', trailer: 'https://www.youtube.com/watch?v=7TavVZMewpY' },
    { title: 'Doctor Strange in the Multiverse of Madness', poster: './images/poster5.jpg', trailer: 'https://www.youtube.com/watch?v=aWzlQ2N6qqg' },
    { title: 'Black Panther: Wakanda Forever',              poster: './images/poster6.jpg', trailer: 'https://www.youtube.com/watch?v=_Z3QKkl1WyM' },
    { title: 'Detective Conan: Black Iron Submarine',       poster: './images/poster6.jpg', trailer: 'https://www.youtube.com/watch?v=7n2mt3I2D3U' },
  ];
  

const filmInput = document.querySelector('.film-select');
const filmList = document.querySelector('.film-results');

const theaterSelect = document.querySelector('.theater-select');
const dateSelect = document.querySelector('.date-select');
const timeSelect = document.querySelector('.time-select');

const previewBox = document.querySelector('.ticket-preview');
const previewFilm = document.querySelector('.film-name-pv-value');
const previewTheater = document.querySelector('.theater-name-pv-value');
const previewDateTime = document.querySelector('.date-time-pv-value');
const posterImg = document.querySelector('.ticket-filmposter img');

const numberSeat = document.querySelector('.number-seat-selected');
const pricePerSeat = document.querySelector('.price-per-seat');
const totalPrice = document.querySelector('.total-price-value');


//RENDER FILM O HOMEPAGE

//render 1 card
function createFilmCard(film) {
    const card = document.createElement('div');
    card.className = 'film-card';
  
    card.innerHTML = `
      <div class="poster-wrap">
        <img src="${film.poster}" alt="Poster ${film.title}" loading="lazy">
        <div class="poster-overlay">
          <a class="btn-watch" href="${film.trailer}" target="_blank" rel="noopener">
            <i class="bi bi-play-circle"></i> Xem trailer
          </a>
          <a class="btn-book" href="ticket.html">
            <i class="bi bi-ticket-perforated"></i> Đặt vé
          </a>
        </div>
      </div>
      <h3 class="film-title">${film.title}</h3>
    `;
    return card;
  }
//render ra list
function renderFilmGrid() {
    const listFilmContainer = document.querySelector('.listFilm');
    if (!listFilmContainer) return;
  
    listFilmContainer.innerHTML = '';
    films.forEach(film => {
      const card = createFilmCard(film);
      listFilmContainer.appendChild(card);
    });
  }
  

document.addEventListener('DOMContentLoaded', renderFilmGrid);
//xu ly khi o homepage chua dang nhap
document.addEventListener("DOMContentLoaded", () => {
    const curUser = localStorage.getItem("cur_user_name");
    const path = window.location.pathname;
  
    if (path.includes("homepage.html") && !curUser) {
      document.querySelectorAll(".poster-overlay").forEach(overlay => {
        overlay.innerHTML = ""; //ko co button nao o overlay
      });
    }
  });



//search phim + render ra list search
if(filmInput){
    filmInput.addEventListener('input',() => {
        const keyword = filmInput.value.toLowerCase();
        filmList.innerHTML = '';
        if(keyword.trim() === ''){
            if(filmList) filmList.classList.add('hidden');
            return;
        }
        const searchResults = films.filter(film => film.title.toLowerCase().includes(keyword));
        if(searchResults.length === 0){
            if(filmList) filmList.classList.remove('hidden');
            return;
        }
        searchResults.forEach(film => {
            const li = document.createElement('li');
            li.textContent = film.title;
            li.addEventListener('click',() => {
                filmInput.value = film.title;
                if(filmList) filmList.classList.add('hidden');
                updatePreview();
                renderSeat();
            });
            filmList.appendChild(li);
        });
        filmList.classList.remove('hidden');
    });
}

// cap nhat preview ticket
function updatePreview(){
    const selectedFilm = films.find(film => film.title.toLowerCase() === filmInput.value.toLowerCase());
    const theater = theaterSelect.value;
    const date = dateSelect.value;
    const time = timeSelect.value;
    if(!selectedFilm){
        previewBox?.classList.add('hidden');
        return;
    }
    previewFilm.textContent = selectedFilm.title;
    previewTheater.textContent = theater || 'Vui lòng chọn rạp phim';
    previewDateTime.textContent = (date && time) ? `${date} - ${time}` : 'Vui lòng chọn lịch chiếu';
    posterImg.src = selectedFilm.poster;
    previewBox.classList.remove('hidden');

    [theaterSelect, dateSelect, timeSelect].forEach(select => {
        if(select) select.addEventListener('change',updatePreview);
    });
}   


// Xu ly dat ve
// render seat

const rows = ['A','B','C','D','E','F','G']
const columns = 10;



let selectedSeats = new Set(); //set save cac ghe dang pending

function getOrders(){ //lay du lieu cac ghe da sold de doi chieu len render seat
    try{
        return JSON.parse(localStorage.getItem('orders') || '[]');
    } catch {return [];}
}

function saveOrders(orders){ //cap nhat cac ghe da sold
    localStorage.setItem('orders',JSON.stringify(orders));
}

if(pricePerSeat) pricePerSeat.textContent = PRICE_PER_SEAT + ' VND';


//render ghe theo tung suat chieu 

function fillInfo(){
     return !!(filmInput?.value && theaterSelect?.value && 
                dateSelect?.value && timeSelect?.value);
}


function getSoldSeat(theater,film,date,time){ // lay cai ghe da ban
    const orders = getOrders();
    const sold = [];
    orders.forEach(order => {
        if(order.theater === theater && 
            order.film === film && 
            order.date === date && 
            order.time === time) sold.push(...order.seats);

    });
    return new Set(sold);
}

const allSeat = document.querySelector('.all-seat');

function renderSeat(){
    if(!allSeat) return;
    if(!fillInfo()){
        allSeat.innerHTML = '';
        selectedSeats.clear();
        updateTotals();
        return;
    }
    allSeat.innerHTML = ''; //reset lai all seat moi lan chon option khac
    selectedSeats.clear(); // reset cac ghe dang pending
    updateTotals();

    const theater = theaterSelect.value;
    const film = filmInput.value;
    const date = dateSelect.value;
    const time = timeSelect.value; 
    const soldSet = getSoldSeat(theater,film,date,time) ; // lay cac ghe da sold tu localStorage

    const frag = document.createDocumentFragment(); //DOM ao nhu kieu accumulator

    rows.forEach(row => {
        for(let col = 1;col <= 10;col++){
            const id = `${row}${col}`;
            const div = document.createElement('div');
            div.className = 'seat';
            div.dataset.seat = id; // data-seat = "A1" example
            div.textContent = id;

            if(soldSet.has(id)) div.classList.add('sold-seat');
            else{
                div.addEventListener('click',() =>{
                    const isSelect = div.classList.toggle('selected-seat');
                    if(isSelect) selectedSeats.add(id);
                    else selectedSeats.delete(id);
                    updateTotals();
                });
            }
        frag.appendChild(div);
        } 
    });
    allSeat.appendChild(frag);
}


function updateTotals(){
    const numSeat = selectedSeats.size;
    if(numberSeat) numberSeat.textContent = String(numSeat);
    if(pricePerSeat) pricePerSeat.textContent = PRICE_PER_SEAT + ' VND';
    if(totalPrice) totalPrice.textContent = String(numSeat * PRICE_PER_SEAT) + ' VND';
}

function handleChange(){
    updatePreview();
    renderSeat();
    updateTotals();
}

[theaterSelect,dateSelect,timeSelect].forEach(select => {
    if(select) select.addEventListener('change',handleChange);
});

filmInput?.addEventListener('change',handleChange);

document.addEventListener('DOMContentLoaded',() => {
    if(filmInput){
        updatePreview();
        renderSeat();
        updateTotals();
    }
    renderHistory();
})

const payBtn = document.querySelector('.pay-btn');

payBtn?.addEventListener('click',() => {
    // console.log(payBtn);
    if(selectedSeats.size === 0){ alert('Bạn chưa chọn ghế nào'); return;}
    const currentUser = localStorage.getItem('cur_user_name') || 'Khách';
    const username = localStorage.getItem('cur_username');
    const totalPriceOrder = selectedSeats?.size * PRICE_PER_SEAT;

    const orders = getOrders();
    const newOrder =
        {
            id: orders.length ? orders[orders.length-1].id + 1 : 1,
            username,
            user_name: currentUser,
            theater: theaterSelect.value,
            film: filmInput.value,
            date: dateSelect.value,
            time: timeSelect.value,
            seats: Array.from(selectedSeats),
            totalPrice: totalPriceOrder,
            status: 'pending'
        };
    
    orders.push(newOrder);
    saveOrders(orders);
    alert(`Chúc mừng khách hàng ${currentUser} đã thanh toán thành công ${selectedSeats.size} ghế: ${Array.from(selectedSeats).join(', ')}`);
    allSeat.innerHTML = '';
    previewBox.classList.add('hidden');
    filmInput.value = '';
    numberSeat.textContent = 0;
    totalPrice.textContent = 0;

});

// HISTORY

function getPoster(title){
    const f = films.find(film => film.title === title);
    return f ? f.poster : './images/poster1.jpg';
}

function renderHistory(){
    const historyListElement = document.querySelector('.history-buy-list');
    const totalTicketElement = document.querySelector('.totalNumberTicket');
    const totalSpentElement = document.querySelector('.totalNumberSpent');
    const totalPointElement = document.querySelector('.totalNumberPoint');

    if(!historyListElement || !totalTicketElement || !totalSpentElement || !totalPointElement) return;

    const currentUsername = localStorage.getItem('cur_username');
    const orders = getOrders().filter(order => order.username === currentUsername);

    const totalTickets = orders.reduce((acc,order) => acc + (order.seats?.length || 0),0);
    const totalSpent = orders.reduce((acc,order) => acc + (order?.totalPrice),0);
    const totalPoints = Math.floor(totalSpent / 10000);

    totalTicketElement.textContent = String(totalTickets);
    totalSpentElement.textContent = String(totalSpent) + ' VND';
    totalPointElement.textContent = String(totalPoints);

    //render bill list
    historyListElement.innerHTML = '';
    orders.forEach(order => {
        const bill = document.createElement('div');
        bill.classList.add('bill');

        const orderPrice = order.totalPrice || 0;
        const orderPoint = Math.floor(orderPrice / 10000);
        const seatsText = (order?.seats || []).join(',');

        bill.innerHTML = `
            <div class="left">
                    <img src="${getPoster(order.film)}" alt="">
                </div>
                <div class="right">
                    <div class="tren">
                        <p class="film-info-text">${order.film}</p>
                        <div class="priceAndPoint">
                            <h2 class="price" style="color:rgb(254, 63, 63);">${orderPrice} VND</h2>
                            <p class="point">+${orderPoint} điểm</p>
                        </div>
                    </div>
                    <div class="duoi">
                        <div class="date">
                            <i class="bi bi-calendar"></i>
                            <p class="date-info">${order.date}</p>
                        </div>
                        <div class="time">
                            <i class="bi bi-clock"></i>
                            <p class="date-info">${order.time}</p>
                        </div>
                        <div class="theater">
                            <i class="bi bi-geo-alt"></i>
                            <p class="theater-info">${order.theater}</p>
                        </div>
                        <div class="seats">
                            <i class="bi bi-ticket-perforated"></i>
                            <p class="seats-info">Ghế: ${seatsText}</p>
                        </div>
                    </div>
                </div>
        `;
        historyListElement.appendChild(bill);
    });

}

//DASHBOARD ADMIN


function checkAdmin(){
    const username = localStorage.getItem('cur_username');
    if(username != 'admin'){
        window.location.replace('homepage.html');
    }
}





function renderDashboard(){
    const totalRevenueElement = document.querySelector('.totalNumberRevenue');
    const totalAllTicketElement = document.querySelector('.totalNumberAllTicket');
    const totalClientElement = document.querySelector('.totalNumberClient');

    if (!totalRevenueElement || !totalAllTicketElement || !totalClientElement) return;

    const orders = getOrders() || [];
    const totalRevenue = orders.reduce((sum,order) => sum + order?.totalPrice,0);
    const totalAllTicket = orders.reduce((sum,order) => sum + (order?.seats?.length || 0),0);
    
    const clients = new Set(
        orders.map(order => order.username).filter(u => u !== 'admin')
    );

    totalRevenueElement.textContent = totalRevenue + ' VND';
    totalAllTicketElement.textContent = String(totalAllTicket);
    totalClientElement.textContent = String(clients.size);
    

    //render showtime
    const showtimeListElement = document.querySelector('.list-show-time');
    orders.forEach(order => {
        const film = order.film;
        const theater = order.theater;
        const date = order.date;
        const time = order.time;
        const revenue = order.totalPrice;
        const numberSeatSold = order.seats.length;

        const showTime = document.createElement('div');
        showTime.classList.add('showTime');

        showTime.innerHTML += `
        <div class="film-text" style="font-weight: 600;">${film}</div>
                    <div class="theater-text">${theater}</div>
                    <div class="date-time-text">
                        <p>${date}</p>
                        <p class="sub-text">${time}</p>
                    </div>
                    <div class="seatSold">
                        <p>${numberSeatSold}/70</p>
                        <p class="sub-text">Còn ${70-numberSeatSold} ghế</p>
                    </div>
                    <div class="showRevenue">
                        <p style="color: rgb(0, 149, 0); font-weight: 600;">${revenue}đ</p>
                        <p class="sub-text">Doanh thu</p>
                    </div>
        `;
        showtimeListElement.appendChild(showTime);
        
    });
}


//Chỉnh sửa info hệ thống
//Theater
const theaters_default = [
    "Cinema Cầu Giấy",
    "Cinema Trần Duy Hưng",
    "Cinema Mỹ Đình",
    "Cinema Thanh Xuân",
];

function getTheaters(){
    const theaters = localStorage.getItem('theaters') ? JSON.parse(localStorage.getItem('theaters')) : [];
    if(Array.isArray(theaters) && theaters.length > 0) return theaters;
    localStorage.setItem('theaters',JSON.stringify(theaters_default));
    return [...theaters_default];
}

function saveTheaters(theaters){
    localStorage.setItem('theaters',JSON.stringify(theaters));
}

function renderTheaterOptionHTML(){
    const theaterSelectElement = document.querySelector('.theater-select');
    if(!theaterSelectElement) return;

    const theaters = getTheaters();
     
    theaterSelectElement.innerHTML = '';
    theaters.forEach(theater => {
        const optionElement = document.createElement('option');
        optionElement.value = theater;
        optionElement.textContent = theater;
        theaterSelectElement.appendChild(optionElement);
    })
}

function renderAdminTheaterList(){
    const theaterListElement = document.querySelector('.theater-list');
    if(!theaterListElement) return;
    const theaters = getTheaters();
    theaterListElement.innerHTML = '';

    theaters.forEach((theater,index) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'theater';
        rowElement.dataset.index = String(index);

        rowElement.innerHTML = `
      <div class="theater-name">${theater}</div>
      <div class="buttons">
        <button class="edit">Chỉnh sửa</button>
        <button class="remove">Xoá</button>
      </div>
    `;

    theaterListElement.appendChild(rowElement);
    })
}

function addButton(){
    const addButtonElement = document.querySelector('.theaterBox .add');
    const theaterListElement = document.querySelector('.theater-list');
    if(!theaterListElement) return;

    addButtonElement?.addEventListener('click',() => {
        console.log(addButtonElement);
        const theaters = getTheaters();
        let newTheater = prompt('Nhập tên rạp chiếu phim mới:');
        if(newTheater == null) return;
        newTheater = newTheater.trim();
        if(!newTheater) return alert('Vui lòng nhập tên rạp');
        
        if (theaters.includes(newTheater)) {
            alert("Tên rạp đã tồn tại.");
            return;
        }
        theaters.push(newTheater);
        saveTheaters(theaters);

        renderTheaterOptionHTML();
        renderAdminTheaterList();
    })
}

function editAndRemoveButton(){
    const theaterListElement = document.querySelector('.theater-list');
if(!theaterListElement) return;

theaterListElement?.addEventListener('click',(e) => {
    const btn = e.target.closest('button');
    if(!btn) return;
    const row = e.target.closest('.theater');
    if(!row) return;

    const theaters = getTheaters();
    const index = Number(row.dataset.index);
    const curTheater = theaters[index];

    if(btn.classList.contains('edit')){
        let newName = prompt('Sửa tên rạp chiếu',curTheater);
        if(newName == null) return;
        newName = newName.trim();
        if(!newName) return alert('Vui lòng nhập tên rạp');

        if(theaters.includes(newName) && newName !== curTheater){
            alert('Tên rạp đã tồn tại');
            return;
        }
        theaters[index] = newName;
        saveTheaters(theaters);

        renderTheaterOptionHTML();
        renderAdminTheaterList();
        return;
    }

    if(btn.classList.contains('remove')){
        const ok = confirm(`Xoá rạp ${curTheater}?`);
        if(!ok) return;
        theaters.splice(index,1);
        saveTheaters(theaters);
        renderTheaterOptionHTML();
        renderAdminTheaterList();
    }
})
}


document.addEventListener('DOMContentLoaded',() => {
    if(window.location.pathname.includes('dashboard.html')){
        // checkAdmin();
        renderDashboard();
    }
    if(document.querySelector('.editDataBox')){
        renderAdminTheaterList();
        addButton();
        editAndRemoveButton();
    }
    renderTheaterOptionHTML();
    if (document.querySelector('.list-bill')) {
        renderBillListDashBoard();
      }
});



// Bill Management

document.addEventListener('change', (e) => {
    if (!e.target.classList.contains('paymentStatusValue')) return;
  
    const select = e.target;

    select.classList.remove('pending', 'success');
    if (select.value === 'pending') {
      select.classList.add('pending');
    } else if (select.value === 'success') {
      select.classList.add('success');
    }

    const billEl = select.closest('.bill-info');
    const orderId = Number(billEl?.dataset.id);
    if (!orderId) return;
  
    const orders = getOrders();
    const idx = orders.findIndex(o => Number(o.id) === orderId);
    if (idx !== -1) {
      orders[idx].status = select.value;
      saveOrders(orders);
    }
  });
  

function renderBillListDashBoard(){
    const listBillElement = document.querySelector('.list-bill');
    if(!listBillElement) return;

    const orders = getOrders();
    listBillElement.innerHTML = '';

    if(orders.length === 0) return;

    orders.forEach(order => {
        const acc = (accounts || []).find(client => client.username === order.username);    
        const seatsText = (order.seats || []).join(', ');
        const seatCount = order.seats?.length || 0;
        const totalStr = (order.totalPrice || 0);
        const status = order.status === 'success' ? 'success' : 'pending';

        const bill = document.createElement('div');
        bill.classList.add('bill-info');
        bill.dataset.id = String(order.id);

        bill.innerHTML = `
        <div class="poster-bill">
          <img src="${getPoster(order.film)}" alt="poster">
        </div>
        <div class="bill-information">
          <div class="clientInfo">
            <p>Tên khách hàng:</p>
            <span class="clientName">${order.user_name || 'Khách'}</span>
            <p>Tên tài khoản khách hàng:</p>
            <span class="clientUsername">${order.username || '—'}</span>
            <p>Email:</p>
            <span class="clientEmail">${acc.email || '—'}</span>
          </div>
  
          <div class="showTimeInfo">
            <p>Phim:</p>
            <span class="filmName">${order.film}</span>
            <p>Rạp:</p>
            <span class="theaterName">${order.theater}</span>
            <p>Ngày giờ:</p>
            <span class="dateTime">${order.date} - ${order.time}</span>
          </div>
  
          <div class="ticketInfo">
            <p>Số lượng ghế:</p>
            <span class="billTotalnumberSeat">${seatCount} (${seatsText})</span>
            <p>Giá vé:</p>
            <span class="pricePerSeat">80000 VND</span>
            <p>Tổng tiền:</p>
            <span class="billTotalPrice">${totalStr} VND</span>
          </div>
  
          <div class="paymentStatus">
            <p>Tình trạng thanh toán</p>
            <select class="paymentStatusValue ${status}">
              <option value="pending" ${status === 'pending' ? 'selected' : ''}>Đang chờ</option>
              <option value="success" ${status === 'success' ? 'selected' : ''}>Thành công</option>
            </select>
          </div>
        </div>
      `;
  
        listBillElement.appendChild(bill);
    });

    
}
  
