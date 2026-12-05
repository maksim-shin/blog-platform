
import { format } from 'date-fns'
import user_icon from '../../assets/profile.svg'
import './UserInfo.css'

const UserInfo = ({ author, createdAt }) => {
    return (
        <div className='user_block'>
            <img className={'user_logo_border user_logo'} src={author.image || user_icon} alt='`user avatar' />
            <div className='user_info'>
                <div className='user_name'>{author.username}</div>
                <div className='created_time'>{format(new Date(createdAt), 'dd MMMM yyyy')}</div>
            </div>

        </div>
    )
}

export default UserInfo