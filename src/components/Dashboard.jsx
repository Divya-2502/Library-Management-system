import Logo from '../assets/dashboard_images/logo-icon.png'
import DashboardImg from '../assets/dashboard_images/dashboard-sidebar.png'
import Books from '../assets/dashboard_images/book-sidebar.png'
import Member from '../assets/dashboard_images/member-sidebar.png'
import Return from '../assets/dashboard_images/return-sidebar.png'
import Search from '../assets/dashboard_images/search-sidebar.png'
import Logout from '../assets/dashboard_images/logout-sidebar.png'
import Menu from '../assets/dashboard_images/menu.png'
import User from '../assets/dashboard_images/user.png'
import Bookscard from '../assets/dashboard_images/books-card.png'
import Borrowcard from '../assets/dashboard_images/borrow-card.png'
import Returncard from '../assets/dashboard_images/return-card.png'
import Addbookaction from '../assets/dashboard_images/add-book-action.png'
import Addmemberaction from '../assets/dashboard_images/add-member-action.png'
import Returnaction from '../assets/dashboard_images/return-action.png'
import Reportsaction from '../assets/dashboard_images/reports-action.png'
import Nodata from '../assets/dashboard_images/no-data.png'
import SidebarImg from '../assets/dashboard_images/sidebar-bg.png'
import AddbkmSidebar from '../assets/dashboard_images/add-bm-sidebar.png'
import ManagebkmSidebar from '../assets/dashboard_images/manage-bm-sidebar.png'
import DropdownIcon from '../assets/dashboard_images/down-arrow.png'
// import Welcome from '../assets/dashboard_images/welcome-img.png'
import '../css/dashboard.css'
import { useContext, useState } from 'react'
import { Authcontext } from '../content/AuthContent'

function Dashboard(){
    const [sidebarmenu, Setsidebarmenu] = useState("open");
    console.log(sidebarmenu);
    function sidebarclick(){
        Setsidebarmenu(sidebarmenu === "open" ? "close" : "open");
        console.log(sidebarmenu);
    }
    const {logout} = useContext(Authcontext);
    function logoutclick(){
        logout();
        <Navigate to='/login' replace/>
    }
    const [dropdown, SetDropdown] = useState('close')

    return(
        <div className="d-flex">
            <div className="sidebar-nav text-white"  style={{width: sidebarmenu === "open" ? "300px" : "85px"}}>
                <div className='text-center logo-text'>
                    <img src={Logo} alt="logo image" className='img-fluid'/>
                    <h3 style={{display: sidebarmenu === "open" ? "block" : "none"}}>Library</h3>
                    <p style={{display: sidebarmenu === "open" ? "block" : "none"}}>Management System</p>
                </div>
                <div className='sidebar-lists px-4 mt-4'>
                    <p className='fs-18 mb-4'><span className='pe-3'><img src={DashboardImg} className='img-fluid' alt="dashboard image" /></span><span style={{display: sidebarmenu === "open" ? "inline" : "none"}}>Dashboard</span></p>
                    <div className='fs-18 mb-4'>
                        <div className={`bk-menu ${dropdown==='books'? "open": "close"}`} onClick={() => {SetDropdown(prev =>prev === 'books' ? '' : 'books');}}>
                            <span className='pe-3'>
                                <img src={Books} className='img-fluid' alt="books image" />
                            </span>
                            <span style={{display: sidebarmenu === "open" ? "inline" : "none"}}>Books</span>
                            <span className='pe-3 float-end'>
                                <img src={DropdownIcon} className='img-fluid' alt="Add Member"/>
                            </span>
                        </div>
                        <div className={`ps-4 mt-2 ${dropdown==='books'? "d-block": "d-none"}`}>
                            <p className='mb-2'>
                                <span className='pe-3'>
                                    <img src={AddbkmSidebar} className='img-fluid' alt="Add Book" width='18px' height='18px'/>
                                </span>
                                <span className='fs-16'>Add Book</span>
                            </p>
                            <p className='mb-2'>
                            <span className='pe-3'>
                                    <img src={ManagebkmSidebar} className='img-fluid' alt="Manage Books" width='18px' height='18px'/>
                                </span>
                                <span className='fs-16'>Manage Books</span>
                            </p>
                        </div>
                    </div>
                    <div className='fs-18 mb-4'>
                        <div className={`member-menu ${dropdown==='members' ? "open" : "close"}`} onClick={() => {SetDropdown(prev =>prev === 'members' ? '' : 'members');}}>
                            <span className='pe-3'>
                            <img src={Member} className='img-fluid' alt="members image" /></span>
                            <span style={{display: sidebarmenu === "open" ? "inline" : "none"}}>Members</span>
                            <span className='pe-3 float-end'>
                                    <img src={DropdownIcon} className='img-fluid' alt="Add Member"/>
                            </span>
                        </div>
                        <div className={`ps-4 mt-2 ${dropdown==='members'? "d-block": "d-none"}`}>
                            <p className='mb-2'>
                                <span className='pe-3'>
                                    <img src={AddbkmSidebar} className='img-fluid' alt="Add Member" width='18px' height='18px'/>
                                </span>
                                <span className='fs-16'>Add Member</span>
                            </p>
                            <p className='mb-2'>
                                <span className='pe-3'>
                                    <img src={ManagebkmSidebar} className='img-fluid' alt="Add Members" width='18px' height='18px'/>
                                </span>
                                <span className='fs-16'>Add Members</span>
                            </p>
                        </div>
                    </div>
                    <p className='fs-18 mb-4'><span className='pe-3'><img src={Return} className='img-fluid' alt="return image" /></span><span style={{display: sidebarmenu === "open" ? "inline" : "none"}}>Issue/Return</span></p>
                    <p className='fs-18 mb-4'><span className='pe-3'><img src={Search} className='img-fluid' alt="search image" /></span><span style={{display: sidebarmenu === "open" ? "inline" : "none"}}>Search</span></p>
                    <p className='fs-18 mb-4 logout-sidebar' onClick={logoutclick}><span className='pe-3'><img src={Logout} className='img-fluid' alt="logout image" /></span><span style={{display: sidebarmenu === "open" ? "inline" : "none"}}>Logout</span></p>
                </div>
                <div className='sidebar-Image' style={{display: sidebarmenu === "open" ? "block" : "none"}}>
                    <img src={SidebarImg} alt="Sidebar Image" className='img-fluid'/>
                </div>
            </div>
            <div className="main-content">
                <div className='header-bar'>
                    <div className='d-flex align-items-center'>
                        <img src={Menu} className='img-fluid sidebar-open-close-icon' alt="members image" onClick={sidebarclick}/>
                        <span className='ps-3 fs-24 fw-600'>Dashboard</span>
                    </div>
                    <div className='d-flex align-items-center'>
                        <img src={User} className='img-fluid' alt="members image" />
                        <span className='ps-2 fs-22 fw-400'>Yaan</span>
                    </div>
                </div>
                <div className='content'>
                    <div className='welcome-username'>
                        <p className='fs-24 fw-600'>Welcome back, Yaan!👋</p>
                        <p>Here's an overview of your library system.</p>
                        {/* <div>
                            <img src={Welcome} alt='welcome side image' className='img-fluid' />
                        </div> */}
                    </div>
                    <div className='books-borrowings-returns row'>
                        <div className='books-card col-sm-4'>
                            <div className='card-bk row m-0'>
                                <div className='col-sm-4 bk-img'>
                                    <img src={Bookscard} className='img-fluid' alt="members image" />
                                </div>
                                <div className='offset-sm-1 col-sm-7 d-grid'>
                                    <span className='fs-40 fw-700'>189</span>
                                    <span className='fs-18 fw-600'>Books</span>
                                    <span className='card-desc'>Total books in library</span>
                                </div>
                            </div>
                        </div>
                        <div className='borrowings-card col-sm-4'>
                            <div className='card-bk row m-0'>
                                <div className='col-sm-4 brw-img'>
                                    <img src={Borrowcard} className='img-fluid' alt="members image" />
                                </div>
                                <div className='offset-sm-1 col-sm-7 d-grid'>
                                    <span className='fs-40 fw-700'>18</span>
                                    <span className='fs-18 fw-600'>Borrowings</span>
                                    <span className='card-desc'>Active Borrowings</span>
                                </div>
                            </div>
                        </div>
                        <div className='returns-card col-sm-4'>
                            <div className='card-bk row m-0'>
                                <div className='col-sm-4 ret-img'>
                                    <img src={Returncard} className='img-fluid' alt="members image" />
                                </div>
                                <div className='offset-sm-1 col-sm-7 d-grid'>
                                    <span className='fs-40 fw-700'>12</span>
                                    <span className='fs-18 fw-600'>Deposists/Returns</span>
                                    <span className='card-desc'>Returned this month</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='recent-activity-quick-actions'>
                        <div className='row'>
                            <div className='col-sm-8'>
                                <div className='recent-activity'>
                                    <p className='fs-24 fw-600'>Recent Activity</p>
                                    <div className='nodata-div'>
                                        <img src={Nodata} alt="No Data" className='img-fluid'/>
                                    </div>
                                </div>
                            </div>
                            <div className='col-sm-4'>
                                <div className='quick-actions'>
                                    <p className='fs-24 fw-600'>Quick Actions</p>
                                    <div className='quick-actions-container'>
                                        <div className='addbk-action'>
                                            <img src={Addbookaction} className='img-fluid' alt="members image" />
                                            <p className='mb-0 fs-16 fw-600 mt-3'>Add Book</p>
                                        </div>
                                        <div className='addmem-action'>
                                            <img src={Addmemberaction} className='img-fluid' alt="members image" />    
                                            <p className='mb-0 fs-16 fw-600 mt-3'>Add Member</p>
                                        </div>
                                        <div className='issueret-action'>
                                            <img src={Returnaction} className='img-fluid' alt="members image" />
                                            <p className='mb-0 fs-16 fw-600 mt-3'>Issue/Return</p>
                                        </div>
                                        <div className='report-action'>
                                            <img src={Reportsaction} className='img-fluid' alt="members image" />    
                                            <p className='mb-0 fs-16 fw-600 mt-3'>Reports</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard