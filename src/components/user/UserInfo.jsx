
import { format } from 'date-fns'
import user_icon from '../../assets/profile.svg'
import './UserInfo.css'
import { Link } from 'react-router-dom'

const UserInfo = ({ author, createdAt }) => {
    return (
        <div className='user_block'>

            <Link to={`/profile/${author.username}`}>
             <img className={'user_logo_border user_logo'} src={author.image || user_icon} alt='`user avatar' />
            </Link>

            <div className='user_info'>
                <Link to={`/profile/${author.username}`} className='user_name'>{author.username}</Link>
                <div className='created_time'>{format(new Date(createdAt), 'dd MMMM yyyy')}</div>
            </div>

        </div>
    )
}

export default UserInfo