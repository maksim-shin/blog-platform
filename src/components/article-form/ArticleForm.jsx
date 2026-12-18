import React, { useState, useContext, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import './ArticleForm.css'
import writePost from '../../services/writePost'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate, useParams } from 'react-router-dom'
import plus_icon from '../../assets/plus.webp'
import useArticle from '../../hooks/useArticle'
import getArticle from '../../services/getArticle'




const ArticleForm = () => {
    const { slug } = useParams();
    const isEdit = Boolean(slug);
    const { article, isLoading, error } = useArticle(slug);
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState('');


    const { user } = useContext(AuthContext)
    const navigate = useNavigate()
    const {
        register,
        formState: { errors },
        handleSubmit,
        reset
    } = useForm()

    useEffect(() => {
        const loadArticle = async () => {
            const response = await getArticle(slug)
            console.log('slug:', slug)
console.log('response:', response)
            reset(response)
            setTags(response.tagList || [])
        }
        if (!slug) return
        loadArticle()

    }, [slug])


    const postArticle = async (newArticle) => {



        try {
            const createdArticle = await writePost({
                ...newArticle,
                tagList: tags,
                token: user.token,
                isEdit,
                slug
            })
            navigate(`/articles/${createdArticle.slug}`)
        } catch (error) {
            console.log(error);
        }
    }

    const addTag = () => {
        setTags([...tags, tagInput])
        setTagInput('')

        console.log(tags);
    }


    return (
        <>
            <form
                onSubmit={handleSubmit(postArticle)}
                className='new-article-container'>
                <input className='title-input'
                    type="text"
                    {...register('title', {
                        required: {
                            value: true,
                            message: 'Title is required.'
                        },
                        minLength: {
                            value: 3,
                            message: 'Title must include minimum 3 characters.'
                        }
                    })}
                    placeholder='Title' />

                {errors.title && <p>{errors.title.message}</p>}



                <input className='description-input'
                    type="text"
                    {...register('description', {
                        required: {
                            value: true,
                            message: 'Description is required.'
                        }
                    })}
                    placeholder='Short description' />

                {errors.description && <p>{errors.description.message}</p>}



                <textarea className='body-input'
                    {...register('body', {
                        required: {
                            value: true,
                            message: 'Write your post.'
                        }
                    })}
                    placeholder='Input your text' />

                {errors.body && <p>{errors.body.message}</p>}


                <div className='tag-container'>
                    <ul className='tags-list'>
                        {tags.map((tag, index) =>
                            <li key={index}>{tag}</li>
                        )}
                    </ul>
                    <div className='tag-input-container'>
                        <span>#</span>
                        <input
                            value={tagInput}
                            onChange={(event) => { setTagInput(event.target.value) }}
                            className='tag-input' name='tagInput' />
                        <button
                            onClick={addTag}
                            type="button"
                            className="add-tag-btn"
                        >
                            <img src={plus_icon} alt="Add tag" />
                        </button>

                    </div>

                </div>


                <button
                    className='submit-btn'
                    type='submit'>{isEdit ? 'Update Article' : 'Publish Article'}
                </button>
            </form>
        </>
    )
}

export default ArticleForm



